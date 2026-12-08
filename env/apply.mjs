#!/usr/bin/env node
/**
 * Apply the manifest in env/plugins.json to this machine.
 *
 *   node env/apply.mjs                 # 默认 dry-run，只打印差异
 *   node env/apply.mjs --yes           # 真正执行安装/卸载并补齐 bundle 注册
 *   node env/apply.mjs --yes --no-skills   # 只同步插件，不动技能
 *   node env/apply.mjs --force         # DSH 正在运行时也继续（不推荐）
 *
 * 逻辑名解析依赖 env/machines/<主机名>.json。新机器第一次用：
 *   1. 复制另一台的机器档案改名，或直接运行 capture 让它生成一份空白档案
 *   2. 按本机实际目录填好 localPaths / dshCli
 *   3. 再运行本脚本
 */
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFile, spawnSync } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(HERE);
const argv = process.argv.slice(2);
const yes = argv.includes('--yes');
const force = argv.includes('--force');
const withSkills = !argv.includes('--no-skills');
const log = (...a) => process.stdout.write(a.join(' ') + '\n');
const norm = p => p.replace(/\\/g, '/').replace(/\/+$/, '');

const host = os.hostname();
const PROFILE = path.join(os.homedir(), '.dsh', 'profiles', 'desktop');
const PROFILE_PKG = path.join(PROFILE, 'package.json');
const MANIFEST = argv.includes('--manifest')
  ? path.resolve(argv[argv.indexOf('--manifest') + 1])
  : path.join(HERE, 'plugins.json');
const MACHINE = path.join(HERE, 'machines', host + '.json');

async function readJson(p, fallback) {
  try { return JSON.parse(await fsp.readFile(p, 'utf8')); } catch { return fallback; }
}

// ---------- 解析逻辑名 ----------
function resolveSpec(name, entry, machine) {
  const { spec, builtin } = entry;
  if (builtin || !spec) return null;
  if (spec.startsWith('local:')) {
    const key = spec.slice(6);
    const p = machine.localPaths?.[key];
    if (!p) throw new Error(`机器档案缺少 localPaths["${key}"]（插件 ${name}）`);
    return 'link:' + norm(p);
  }
  if (spec.startsWith('local-file:')) {
    const rest = spec.slice(11);
    const i = rest.indexOf(':');
    const key = rest.slice(0, i), rel = rest.slice(i + 1);
    const p = machine.localPaths?.[key];
    if (!p) throw new Error(`机器档案缺少 localPaths["${key}"]（插件 ${name}）`);
    return 'file:' + norm(p) + '/' + rel;
  }
  return spec;
}

// ---------- DSH 进程检查 ----------
function dshRunning() {
  const r = spawnSync('tasklist', ['/FO', 'CSV', '/NH'], { encoding: 'utf8', windowsHide: true });
  if (r.status !== 0 || !r.stdout) return [];
  return r.stdout.split(/\r?\n/)
    .map(l => (l.match(/^"([^"]+)"/) || [])[1])
    .filter(n => n && /deepseek\s*harness|^dsh(\.exe)?$/i.test(n));
}

// ---------- main ----------
const manifest = await readJson(MANIFEST, null);
if (!manifest) { log('缺少 env/plugins.json，先运行 capture'); process.exit(1); }
const machine = await readJson(MACHINE, null);
if (!machine) {
  log(`本机没有机器档案: ${path.relative(ROOT, MACHINE)}`);
  log('先运行 node env/capture.mjs 生成，然后填好 localPaths / dshCli');
  process.exit(1);
}

const pkg = await readJson(PROFILE_PKG, null);
if (!pkg) { log('找不到 profile: ' + PROFILE_PKG); process.exit(1); }
const liveDeps = pkg.dependencies || {};
const liveBundles = pkg.dsh?.profile?.bundles || [];

const wanted = {};
for (const [name, entry] of Object.entries(manifest.plugins)) {
  const spec = resolveSpec(name, entry, machine);
  if (spec) wanted[name] = { spec, bundle: !!entry.bundle };
}

const toAdd = [], toUpdate = [], toRemove = [];
for (const [name, w] of Object.entries(wanted)) {
  const cur = liveDeps[name];
  if (!cur) toAdd.push([name, w.spec]);
  else if (norm(cur) !== norm(w.spec)) toUpdate.push([name, cur, w.spec]);
}
for (const name of Object.keys(liveDeps)) {
  if (!wanted[name]) toRemove.push([name, liveDeps[name]]);
}

const wantBundles = Object.keys(manifest.plugins).filter(n => manifest.plugins[n].bundle);
const bundleAdd = wantBundles.filter(b => !liveBundles.includes(b));
const bundleRemove = liveBundles.filter(b => !wantBundles.includes(b));

log(`清单来自 ${manifest.updatedBy} @ ${manifest.updatedAt}`);
log(`本机 ${host}：现有 ${Object.keys(liveDeps).length} 插件 / ${liveBundles.length} bundle`);
log('');
const show = (label, rows) => {
  if (!rows.length) return;
  log(label);
  for (const r of rows) log('  ' + (Array.isArray(r) ? r.join('  ->  ') : r));
  log('');
};
show(`需要安装 (${toAdd.length}):`, toAdd);
show(`需要变更版本 (${toUpdate.length}):`, toUpdate);
show(`需要卸载 (${toRemove.length}):`, toRemove);
show(`bundle 待注册 (${bundleAdd.length}):`, bundleAdd);
show(`bundle 待移除 (${bundleRemove.length}):`, bundleRemove);

const nothing = !toAdd.length && !toUpdate.length && !toRemove.length && !bundleAdd.length && !bundleRemove.length;
if (nothing) {
  log('插件已与清单一致。' + (withSkills ? '' : ' 技能同步已跳过。'));
  if (!yes || !withSkills) process.exit(0);
}

if (!yes) {
  log('以上为 dry-run。确认无误后加 --yes 执行。');
  process.exit(0);
}

const running = dshRunning();
if (running.length && !force) {
  log(`检测到 DSH 正在运行（${[...new Set(running)].join(', ')}），请先从托盘完全退出再重试。`);
  log('如确认可以继续，加 --force（可能导致文件被占用或安装超时）。');
  process.exit(2);
}

const cli = machine.dshCli || path.join(process.env.LOCALAPPDATA || '', 'Programs', 'DeepSeek Harness', 'resources', 'runtime', 'cli', 'bin', 'dsh.cmd');
const pnpmArgs = (...a) => ['plugin', '--profile', 'desktop', ...a];

async function dsh(...a) {
  log('  $ dsh ' + a.join(' '));
  const r = await run(cli, pnpmArgs(...a), { cwd: PROFILE, windowsHide: true, maxBuffer: 1 << 26, shell: false });
  const out = (r.stdout || '') + (r.stderr || '');
  if (out.trim()) process.stdout.write(out.split(/\r?\n/).map(l => '    ' + l).join('\n') + '\n');
}

let failed = 0;
for (const [name] of toRemove) {
  try { await dsh('remove', name); } catch (e) { failed++; log(`  ! 卸载 ${name} 失败: ${e.message.split('\n')[0]}`); }
}
for (const [name, spec] of toAdd) {
  try { await dsh('add', `${name}@${spec}`); } catch (e) { failed++; log(`  ! 安装 ${name} 失败: ${e.message.split('\n')[0]}`); }
}
for (const [name, , spec] of toUpdate) {
  try { await dsh('add', `${name}@${spec}`); } catch (e) { failed++; log(`  ! 更新 ${name} 失败: ${e.message.split('\n')[0]}`); }
}

// 补齐 bundle 注册：pnpm 安装后重读 package.json，缺的补上
const after = await readJson(PROFILE_PKG, pkg);
const afterBundles = after.dsh?.profile?.bundles || [];
const finalBundles = afterBundles
  .filter(b => wantBundles.includes(b) || !bundleRemove.includes(b));
for (const b of wantBundles) if (!finalBundles.includes(b)) finalBundles.push(b);
if (JSON.stringify(finalBundles) !== JSON.stringify(afterBundles)) {
  after.dsh = after.dsh || {};
  after.dsh.profile = after.dsh.profile || {};
  after.dsh.profile.bundles = finalBundles;
  await fsp.writeFile(PROFILE_PKG, JSON.stringify(after, null, 2) + '\n');
  log(`已修正 bundle 列表：${afterBundles.length} -> ${finalBundles.length}`);
}

if (withSkills) {
  log('\n还原技能 ...');
  const r = spawnSync(process.execPath, [path.join(ROOT, 'restore.mjs')], { cwd: ROOT, stdio: 'inherit', windowsHide: true });
  if (r.status !== 0) { failed++; log('  ! 技能还原失败，请手动检查 restore.mjs 输出'); }
}

log('');
log(failed ? `完成，但有 ${failed} 项失败，请检查上面的输出。` : '全部完成。重启 DSH 生效。');
process.exit(failed ? 1 : 0);
