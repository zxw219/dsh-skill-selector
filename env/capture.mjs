#!/usr/bin/env node
/**
 * Capture this machine's DSH environment into a machine-agnostic manifest.
 *
 *   node env/capture.mjs              # 采集并写入 env/plugins.json + snapshots/environment.json
 *   node env/capture.mjs --dry-run    # 只打印结果，不写文件
 *
 * 采集内容：
 *   1. ~/.dsh/profiles/desktop/package.json 的 dependencies + dsh.profile.bundles
 *   2. 绝对路径（link:/file:）转换成 local:<逻辑名> / local-file:<逻辑名>:<相对路径>
 *      逻辑名到绝对路径的映射保存在 env/machines/<主机名>.json，每台机器一份
 *   3. ~/.dsh/skills 下的技能，按来源标记 bundle / github / local
 *
 * 生成的两份文件分工：
 *   env/plugins.json          —— 唯一真源，不含任何绝对路径，机器无关
 *   snapshots/environment.json —— 兼容 restore.mjs 的旧格式，含技能清单
 */
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(HERE);
const argv = process.argv.slice(2);
const dryRun = argv.includes('--dry-run');
// 只生成/更新本机机器档案，不覆盖清单（新机器第一次使用时用这个）
const machineOnly = argv.includes('--machine-only');
const log = (...a) => process.stdout.write(a.join(' ') + '\n');
const warn = (...a) => process.stdout.write('  ! ' + a.join(' ') + '\n');

const PROFILE = path.join(os.homedir(), '.dsh', 'profiles', 'desktop');
const PROFILE_PKG = path.join(PROFILE, 'package.json');
const SKILLS_ROOT = path.join(os.homedir(), '.dsh', 'skills');
const BUNDLE_DIR = path.join(ROOT, 'snapshots', 'skills');
const ENV_JSON = path.join(ROOT, 'snapshots', 'environment.json');
const MACHINE_DIR = path.join(HERE, 'machines');
const PLUGINS_JSON = path.join(HERE, 'plugins.json');

const norm = p => p.replace(/\\/g, '/').replace(/\/+$/, '');
const host = os.hostname();

// 忽略指定字段后比较两份对象内容是否一致
function sameContent(a, b, ignore = []) {
  const strip = o => JSON.stringify(o, (k, v) => (ignore.includes(k) ? undefined : v));
  return strip(a) === strip(b);
}

async function readJson(p, fallback) {
  try { return JSON.parse(await fsp.readFile(p, 'utf8')); } catch { return fallback; }
}
async function listDirs(p) {
  try {
    const es = await fsp.readdir(p, { withFileTypes: true });
    return es.filter(e => e.isDirectory()).map(e => e.name).sort();
  } catch { return []; }
}

// ---------- 1. 机器档案 ----------
async function loadMachine() {
  await fsp.mkdir(MACHINE_DIR, { recursive: true });
  const file = path.join(MACHINE_DIR, host + '.json');
  const existing = await readJson(file, null);
  if (existing) return { file, machine: existing, created: false };
  const machine = {
    host,
    role: 'unknown',
    user: os.userInfo().username,
    home: norm(os.homedir()),
    localPaths: {},
    dshCli: '',
    skillsRoot: norm(SKILLS_ROOT),
  };
  return { file, machine, created: true };
}

// 把本机绝对路径反向映射成逻辑名；遇到没登记过的路径就自动补进机器档案
function toToken(spec, machine) {
  const entries = Object.entries(machine.localPaths);
  if (spec.startsWith('link:')) {
    const p = norm(spec.slice(5));
    for (const [k, v] of entries) if (norm(v) === p) return { token: 'local:' + k };
    const key = path.basename(p);
    machine.localPaths[key] = p;
    warn(`新本地路径已登记: ${key} -> ${p}`);
    return { token: 'local:' + key, added: true };
  }
  if (spec.startsWith('file:')) {
    const p = norm(spec.slice(5));
    for (const [k, v] of entries) {
      const base = norm(v);
      if (p === base) return { token: 'local:' + k };
      if (p.startsWith(base + '/')) return { token: `local-file:${k}:${p.slice(base.length + 1)}` };
    }
    warn(`未登记的 file: 路径（原样保留）: ${p}`);
    return { token: spec };
  }
  return { token: spec };
}

// ---------- 2. 技能清单 ----------
function parseFrontMatter(text) {
  const out = { name: '', description: '' };
  const lines = text.split(/\r?\n/);
  if (lines[0] !== '---') return out;
  let i = 1, key = null, buf = [];
  const flush = () => {
    if (!key) return;
    let v = buf.join(' ').trim().replace(/^['"]|['"]$/g, '');
    if (v) out[key] = v;
    key = null; buf = [];
  };
  for (; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim() === '---') break;
    const m = /^([A-Za-z_-]+):\s*(.*)$/.exec(line);
    if (m) {
      flush();
      const [, k, v] = m;
      if (k === 'name' || k === 'description') {
        key = k;
        buf = (v === '>' || v === '|' || v === '') ? [] : [v];
      }
    } else if (key && /^\s+\S/.test(line)) {
      buf.push(line.trim());
    }
  }
  flush();
  return out;
}

async function readSkillMeta(dir) {
  for (const f of ['SKILL.md', 'skill.md', 'README.md']) {
    const p = path.join(SKILLS_ROOT, dir, f);
    try {
      const text = await fsp.readFile(p, 'utf8');
      const fm = parseFrontMatter(text);
      const desc = fm.description || (text.split(/\r?\n/).find(l => l.trim() && !l.startsWith('#')) || '').trim();
      return { name: fm.name || dir, description: desc.slice(0, 300) };
    } catch { /* try next */ }
  }
  return { name: dir, description: '' };
}

async function buildSkills(prev) {
  const prevByDir = new Map((prev?.skills || []).map(s => [s.dir, s]));
  const bundled = new Set(await listDirs(BUNDLE_DIR));
  const dirs = await listDirs(SKILLS_ROOT);
  const skills = [];
  for (const dir of dirs) {
    const prevEntry = prevByDir.get(dir);
    let source;
    if (bundled.has(dir)) source = { type: 'bundle', path: 'snapshots/skills/' + dir };
    else if (prevEntry?.source?.type === 'github') source = prevEntry.source;
    else source = { type: 'local' };
    const meta = prevEntry && prevEntry.description
      ? { name: prevEntry.name, description: prevEntry.description }
      : await readSkillMeta(dir);
    skills.push({ dir, name: meta.name, description: meta.description, group: prevEntry?.group ?? null, source });
  }
  const counts = skills.reduce((a, s) => (a[s.source.type] = (a[s.source.type] || 0) + 1, a), {});
  return { skills, counts };
}

// ---------- main ----------
const { file: machineFile, machine, created } = await loadMachine();
if (created) warn(`新建机器档案: ${machineFile}（请补充 localPaths 后重跑）`);

const pkg = await readJson(PROFILE_PKG, null);
if (!pkg) {
  log('找不到 profile: ' + PROFILE_PKG);
  process.exit(1);
}
const deps = pkg.dependencies || {};
const bundles = pkg.dsh?.profile?.bundles || [];

const plugins = {};
let unresolved = 0;
for (const [name, spec] of Object.entries(deps)) {
  const { token } = toToken(spec, machine);
  if (token === spec && /^(link|file):/i.test(spec)) unresolved++;
  plugins[name] = { spec: token, bundle: bundles.includes(name) };
}
for (const b of bundles) {
  if (!plugins[b]) plugins[b] = { builtin: true, bundle: true };
}

if (machineOnly) {
  await fsp.mkdir(MACHINE_DIR, { recursive: true });
  if (!machine.dshCli) {
    const guess = path.join(process.env.LOCALAPPDATA || '', 'Programs', 'DeepSeek Harness', 'resources', 'runtime', 'cli', 'bin', 'dsh.cmd');
    if (fs.existsSync(guess)) machine.dshCli = norm(guess);
  }
  machine.skillsRoot = machine.skillsRoot || norm(SKILLS_ROOT);
  await fsp.writeFile(machineFile, JSON.stringify(machine, null, 2) + '\n');
  log(`主机 ${host}：已生成机器档案 ${path.relative(ROOT, machineFile).replace(/\\/g, '/')}`);
  for (const [k, v] of Object.entries(machine.localPaths)) log(`  ${k} -> ${v}`);
  if (!machine.dshCli) log('  ! 没找到 dshCli，请手动填写机器档案里的 dshCli');
  log('下一步：node env/apply.mjs');
  process.exit(0);
}

const manifest = {
  schema: 'dsh-env@1',
  profile: 'desktop',
  updatedAt: new Date().toISOString(),
  updatedBy: host,
  pluginCount: Object.keys(plugins).length,
  bundleCount: Object.values(plugins).filter(p => p.bundle).length,
  plugins,
};

const prevEnv = await readJson(ENV_JSON, null);
const { skills, counts } = await buildSkills(prevEnv);

const envSnapshot = {
  schema: 'dsh-environment-snapshot@2',
  generatedAt: new Date().toISOString(),
  machine: host,
  dshProfile: 'desktop',
  restore: prevEnv?.restore || { script: 'restore.mjs' },
  plugins: {
    enabled: bundles.slice(),
    dependencies: Object.fromEntries(
      Object.entries(plugins)
        .filter(([, v]) => v.spec)
        .map(([k, v]) => [k, v.spec])
    ),
  },
  skillGroups: prevEnv?.skillGroups || [],
  skillCount: skills.length,
  githubSkills: counts.github || 0,
  bundledSkills: counts.bundle || 0,
  skills,
};

log(`主机        ${host}`);
log(`插件        ${manifest.pluginCount} 个，其中注册 bundle ${manifest.bundleCount} 个`);
log(`技能        ${skills.length} 个（bundle ${counts.bundle || 0} / github ${counts.github || 0} / local ${counts.local || 0}）`);
if (unresolved) warn(`${unresolved} 个路径未能转成逻辑名，已原样保留`);
if (counts.local) warn(`${counts.local} 个技能没有纳入仓库快照（source.type=local），另一台机器不会还原`);

if (dryRun) {
  log('\n--dry-run 未写入文件');
  log(JSON.stringify(manifest, null, 2).slice(0, 1200));
} else {
  await fsp.mkdir(path.dirname(PLUGINS_JSON), { recursive: true });
  // 内容没变就不动时间戳，避免每次 capture 都产生无意义的 diff
  const prevManifest = await readJson(PLUGINS_JSON, null);
  if (prevManifest && sameContent(prevManifest, manifest, ['updatedAt', 'updatedBy'])) {
    manifest.updatedAt = prevManifest.updatedAt;
    manifest.updatedBy = prevManifest.updatedBy;
  }
  if (prevEnv && sameContent(prevEnv, envSnapshot, ['generatedAt'])) {
    envSnapshot.generatedAt = prevEnv.generatedAt;
  }
  await fsp.writeFile(PLUGINS_JSON, JSON.stringify(manifest, null, 2) + '\n');
  await fsp.writeFile(machineFile, JSON.stringify(machine, null, 2) + '\n');
  await fsp.writeFile(ENV_JSON, JSON.stringify(envSnapshot, null, 2) + '\n');
  log('\n已写入 env/plugins.json');
  log('已写入 ' + path.relative(ROOT, machineFile).replace(/\\/g, '/'));
  log('已写入 snapshots/environment.json');
}
