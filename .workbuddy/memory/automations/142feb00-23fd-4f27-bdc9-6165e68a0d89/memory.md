# 环境快照刷新 — 执行记录

## 2026-12-08（本地时间 12-07 夜）
- 结果：306 技能（GitHub 90 / bundle 216），较上次 307 减少 1，删除 rea-video，无新增；提交 a54cef0 已推送 origin/main（5bdd938..a54cef0）。
- 插件：启用 24（新增 dsh-native-agents）；依赖 30（+dsh-document-reader、+dsh-native-agents，-dsh-ccgui，@wenaixi/dsh-ponytail 版本变）。
- 修复 94 条 description：旧快照里 76 条块状 frontmatter（`|`/`>-`）被记成竖线，本次按正文解析并 300 字符截断。
- 无新增技能，故未触发 geegl/directorskills 的 GitHub 路径查找；`restore.sources` 与 ref 原样保留。
- 生成器（临时脚本 .tmp-gen-env.mjs，用后删除）要点：块状 frontmatter 解析、github 来源沿用旧快照、bundle 目录先建 staging 再原子替换、跳过 node_modules/.git/.cache/__pycache__ 与 >512KB 单文件（本轮跳 89 个，44MB / 3383 文件）。
- 坑：`Object.keys(Map)` 返回空数组，导致首轮 added/removed 统计失真；差异统计改用 `git show HEAD:snapshots/environment.json` 对比。
- 工具链：push 走 HTTPS 一次成功，未遇 schannel 报错。

## 2026-11-23
- 结果：307 技能（GitHub 90 / bundle 217），较上次 119 新增 190、删除 2（cinedance-seedance、seedance-20）；提交 5bdd938 已推送 origin/main。
- film-knowledge 90 名成员全部已在旧快照中且磁盘存在，故无新增 GitHub 来源；`restore.sources` 与 ref 原样保留。
- 生成器（本次为临时 Python 脚本 %TEMP%\dsh-gen-env.py）要点：块状 frontmatter 解析、github 来源沿用旧快照、bundle 复制跳过 node_modules/.git/.cache/__pycache__ 与 >512KB 单文件（本轮跳过 89 个，如 mj-browser-image 271MB→5.2MB）、machine 固定 ZXW、skills 按 dir 排序。
- snapshots/skills 从 15MB 增至 53MB（217 目录，3393 文件）。
- 注意：仓库内存在与本任务无关的未提交改动（client.js、index.js、curated-skills.json、skill-localizations.json、full/youmind 参考数据），按 `git add -A` 指令一并纳入本次提交，已在提交信息中注明。
- 工具链：push 走 HTTPS 顺利，未遇 schannel 报错。

## 2026-11-16
- 结果：119 技能（GitHub 90 / bundle 29），无新增、无删除；提交 775f37a 已推送 origin/main。
- 关键事实：`~/.dsh/skills` 目录数与快照一致，snapshots/skills 内容 hash 未变，diff 仅 environment.json。
- 本次修正：89 个影视知识库技能的 description 由空串补全（前次生成器只读单行 frontmatter，`description: |` 块被读成空）。
- 复用要点：生成器为临时脚本（AppData\Local\Temp\dsh-gen-env.mjs），要点 = 块状 frontmatter 解析、github 来源沿用旧快照、bundle 复制跳过 node_modules/.git/.cache/__pycache__ 与 >512KB 文件、machine 固定 "ZXW"、skills 按 dir 排序。
- 工具链：git push 走 HTTPS，未遇 schannel 报错。
