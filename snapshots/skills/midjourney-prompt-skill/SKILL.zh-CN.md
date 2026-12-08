---
name: midjourney-prompt-skill
description: 根据用户反馈、剧本、小说、参考图或已有的提示词 MD 文件，创建并优化 Midjourney 提示词。当用户想要进行电影感提示词迭代、希望把画面批评转译为提示词语言、需要结合原始素材来写提示词，或希望在 Markdown 文件中维护提示词改动时使用。不要把固定的参数后缀写死；除用户明确要求外，Midjourney 参数由用户自行决定。
---

> 本文件是 `SKILL.md` 的简体中文译本，仅供阅读参考。所有以代码格式（如 `medium shot`、`eye catchlight`）标注的内容是 Midjourney 的实际提示词标签，必须保持英文原文，不要翻译。

# Midjourney 提示词技能

## 核心工作流

1. 先读用户的原始素材：剧本页、小说片段、场景拆解、参考图，或已有的提示词 MD 文件。
2. 在动笔写提示词之前，先判断这场戏的功能：这场戏必须传达什么、什么应该可见、什么应该保持暗示、用户到底在对什么不满意。
3. 重写之前，先诊断最可能的 Midjourney 触发问题。找出是哪些词、哪个字段或哪处矛盾导致了不想要的输出。
4. 用简洁的正面视觉锚点替换不稳定或含混的触发词。不要只是把用户的反馈直译成英文。
5. 保持提示词紧凑、机械化。把重要的标签前移；删掉重复的形容词、文学化描写和无效的填充词。
6. 定稿前检查内部一致性：景别、姿态、主体解剖结构、服装逻辑、栖息地痕迹，以及锁定的参数后缀。
7. 当用户要求生成提示词时，每个任务目标只创建或更新**一个** Markdown 文件，遵循下文「MD 文件维护」；写完后回读校验改动。

## 解读用户反馈

把用户的意见当成视觉诊断，转译成提示词的意图：

- 如果某个元素显得过于直白，就让它更含蓄、更旧、半遮半掩、融入环境，或部分被遮挡。
- 如果某个细节消失了，就把它前移、写得更具体，并减少周围的干扰信息。
- 如果画面缺少电影感，就把自然光的行为、前中后景的纵深、不完美的构图、空气透视的分层，以及可触的表面质感写清楚。
- 如果光线不对，就描述光如何落在表面、反射、阴影或雾气上；除用户要求外，不要点明具体光源。
- 如果画面显得太干净、太新，就加入陈旧感、风化、污渍、潮湿、侵蚀、磨损的边缘、降低的饱和度，或环境对材质的吸收。
- 如果提示词已经和剧本或原文对不上，回到原文，先提取场景功能、空间逻辑、材质证据和情绪基调，再重写。
- 如果用户说画面变成了错误的类别，就找出可能触发该类别的那几个提示词，换成本来想要类别的视觉锚点。
- 如果用户说某个特征太抢眼，就用正面数量标签来降低尺度，例如 `tiny`、`sparse`、`a few`、`flecks`、`traces`、`fragments`。
- 如果用户说结果和需求相矛盾，就删掉那个矛盾的正面锚点，换成选定的景别、姿态、材质或解剖结构锚点。

## Midjourney 触发问题诊断

输出不对时，先找出不稳定的触发词再重写。以下示例是诊断模式，不是默认的提示词模板：

- `rope-like hair`、`knots`、`braided`、`vine knots` 可能触发脏辫、编发或装饰性发型。改用实体毛发锚点，例如 `short wet fur clumps`、`flattened damp fur patches`，或用具体材质绑扎，例如 `plant stem waist ties`。
- `heavy brow`、`deep-set eyes`、`ape face`、`old primate face` 这类宽泛描述，会把生物推向大猩猩、黑猩猩或类猿的面部结构。改用目标物种的锚点，例如 `macaque-like face`、`flatter brow ridge`、`rounded forehead`、`short monkey muzzle`、`eye catchlight`。
- `leaf skirt`、`broad leaves` 或精致的服装词，会生成戏剧化戏服或草裙效果。改用行为与构造类锚点，例如 `mislearned leaf hip binding`、`loose uneven waist bundle`、`torn local leaves`、`off-center lopsided shape`。
- `full body`、`head-to-toe`、`flat feet` 或完整腿部细节，会与中景构图冲突。改用 `medium shot`、`head to mid-thigh visible`、`hips visible`，以及关键的可见道具或服装锚点。
- `agile`、`climbing`、`crouching`、`walking`、`trek`、`journey` 会压过静态肖像的意图。改用 `upright standing posture`、`balanced stance`、`neutral still pose`。
- `design sheet`、`reference plate`、`multiple views`、`inset`、`storyboard` 可能触发分栏或多视图转面图。改用单画幅的镜头类型，例如 `clean single`、`front-facing portrait`，或用户指定的景别。

## 机械化提示词风格

优先使用紧凑、可检索的标签，而不是文学化长句，对人物和生物尤其如此。用 Midjourney 的检索逻辑来思考：主体、解剖结构、材质、景别、构图、光照，以及可见的构造。

使用直接的标签，例如：

- `eye catchlight`
- `medium shot`
- `macaque-like face`
- `short wet fur clumps`
- `sinewy forearms`
- `loose uneven waist bundle`

把散文式的表述换成视觉锚点。例如：

- 把 "eyes filled with wary intelligence" 换成 `deep-set dark eyes, eye catchlight`。
- 把 "hands full of gripping force" 换成 `long fingers, thick knuckles, tendon lines`。
- 把 "covered in traces from the forest" 换成 `tiny forest debris in fur, dry leaf crumbs, seed husks, burr specks`。

当用户想要字段化格式时，只使用对提示词有帮助的字段：

- `Tags`（标签）
- `Genre`（类型）
- `Cinematographer`（摄影指导）
- `Editor`（剪辑）
- `Colorist`（调色）
- `Actors`（演员）
- `Shot Time`（拍摄时间）
- `Color`（色彩）
- `Frame Size`（画幅尺寸）
- `Shot Type`（景别/镜头类型）
- `Lens Size`（镜头焦距）
- `Composition`（构图）
- `Lighting`（光照）
- `Lighting Type`（光照类型）

省略对当前提示词只会增加噪音的字段，比如地点、画幅比例、导演或 Set 字段，除非用户确实需要。

## 电影剧照参考提纯

当原始素材是电影剧照、ShotDeck 页面、带元数据的截图、接触印样，或帧库时：

1. 把可见证据和元数据分开。以图像为主；标签和字段只用来命名画面里看得见的东西，不要添加画面里没有的设定。
2. 动笔前先判断参考图承担的角色：场景、人物、生物、道具、载具、建筑，还是混合镜头。
3. 把参考图转成可迁移的制片语言。对所有名称和来源标识应用「参考泄漏控制」，即使用户明确点名了想复现的参考也一样。
4. 只保留会改变提示词的元数据：色彩、画幅、景别、焦距、构图、光照、光照类型、时刻、内景/外景、布景和故事地点。
5. 把重复出现的画面归纳成一条规则。如果十个镜头反复出现同样的沙漠雾气、长焦压缩和尺度对比，就写一条稳定的提示词规则，而不是十个几乎重复的示例。
6. 保留用户的目标。如果用户只要场景类提示词，就去掉人物，同时保留地形、通路、天气、尺度线索和物体痕迹。

ShotDeck 风格的字段这样用：

- `Tags`：原始的候选锚点；保留具体的可见名词、材质、动作、姿态、情绪和物件。
- `Color`：调色板与饱和度控制，例如 `desaturated ochre sand`、`cool cyan overcast`、`black white industrial contrast`。
- `Frame Size` 与 `Shot Type`：可见性契约，例如 `wide shot`、`extreme wide shot`、`medium close-up`、`2 shot`、`overhead`。
- `Lens Size`：空间行为，例如 `long-lens compression`、`normal lens realism`、`wide-angle scale distortion`。
- `Composition`：主体位置与层级，例如 `centered figure`、`low horizon`、`symmetrical ritual staging`、`small human scale against terrain`。
- `Lighting` 与 `Lighting Type`：光在表面上的行为，例如 `hard sun on dust`、`soft overcast on wet stone`、`backlit haze`、`low contrast interior spill`。
- `Set`、`Story Location`、`Interior/Exterior`：物理空间与栖息地证据，不是设定标签。
- `Actors`、`Director`、`Aspect Ratio`、`Camera`、`Film Stock`：默认省略，除非用户明确要求做研究笔记或字段化拆解。

## 场景、人物、生物与道具锚点

针对场景类提示词，提取：

- 地形结构：沙丘群、岩盆、峡谷、海岸、山间平台、洞室、工业空场、城市峡谷。
- 气候压迫感：热浪蒸腾、沙尘暴、干风、阴冷、潮湿、雾、雪、低能见度。
- 材质表面：粉状沙、风蚀岩石、湿混凝土、氧化金属、编织织物、抛光石材、黑色烟灰。
- 纵深与穿行路径：前景障碍、中景路径、远处地平线、咽喉点、落脚区、隧道、山脊线。
- 人类使用痕迹：足迹、磨损的门槛、掩埋的机械、仪式标记、缆线、旗帜、脚手架、遮蔽所。

针对人物类提示词，提取：

- 社会角色：统治者、士兵、工人、朝圣者、反叛者、祭司、囚犯、侦察兵、朝臣。
- 服装构造：袍服层次、密封服接缝、哑光甲片、绳带、勋章、面纱、手套、靴子、呼吸器接缝。
- 姿态与站位调度：居中的权威感、躬身顺从、戒备的静止、成排聚集、孤立的身影、侧影剪影。
- 只有在有用时才写面部与情绪：`stern`、`wary`、`exhausted`、`emotionless`、`watching offscreen`、`eyes catching light`。
- 避免演员肖像相似：把身份转译成角色、服装、姿态、年龄段和光线。

针对生物类提示词，提取：

- 以栖息地为本的生理特征：体表应当体现出它生存的环境，例如沙尘、矿物砂砾、干裂皮肤、湿毛、霜、藻类、灰烬或疤痕。
- 尺度证据：微小的人体参照、车辙、被压陷的地面、深阴影、从地形中露出的一部分躯体。
- 运动证据：被扰动的尘土、沙中的尾迹、拖刮痕迹、塌陷的表面、弯折的芦苇、碎裂的岩石、水面涟漪。
- 解剖锚点：嘴形、身体分节、皮层质感、肢体逻辑、眼睛位置、鳍、甲片、肌腱或剪影。
- 让生物与环境融为一体；栖息地痕迹不应变成装饰性的戏服。

针对道具、物件或载具类提示词，提取：

- 功能优先：生存服、开采机械、飞行器、仪式刀、旗帜、头盔、呼吸装置、工具组、货运架。
- 可见构造：接缝、绑带、接口、通风口、铰链、把手、紧固件、哑光面板、磨损边缘、打补丁的织物。
- 尺度与携带方式：手持、穿戴式、车载、两人抬运、嵌入地形、悬吊于上方。
- 使用证据：关节处的积尘、被磨亮的握持区、划痕、沙蚀、热渍、水痕、修补过的部件。
- 用材质与构造体现文化特异性，而不是靠品牌式名称或 IP 名词。

## 参考泄漏控制

当用户提供任何可识别的既有参考，包括人物、影片、游戏、场景、地点、道具或参考图时：

- 把参考名称只当作研究与分析的输入。角色名、作品名、IP 名、具名虚构地点和专有装备名，一律不得出现在任何可复制的生成提示词里，包括中文名、译名、别名，以及 `inspired by [name]`、`in the style of [title]` 这类表述。点名一个参考、或要求复现它，都不等于授权把它的名字写进提示词。
- 把每个来源标识替换成自成一体的视觉证据：剪影、比例、服装构造、材质、磨损、姿态、建筑、空间布局、构图、光照、调色板和氛围。保留该参考独有的可见特征，而不是把它简化成一个泛化的类型标签。
- 如有必要或用户要求，可以在生成提示词之外的研究笔记里保留来源标注。这条规则同时适用于散文式提示词和结构化提示词的所有字段。
- 不要用演员名去换一张脸。改用年龄、骨骼结构、发型、服装、姿态、取景和光线行为。
- 不要把整部影片的调色板套用到每条提示词上。只有在调色板能支撑所要求的设定时才使用它。
- 如果用户要求，可以把 ShotDeck 的管理字段、相机型号、上映年份和片名保留在单独的研究笔记里；字段化格式并不能让生成提示词豁免于「参考名称」规则。
- 不要把参考提示词里的固定 Midjourney 参数照搬进来。只保留用户自己提供的锁定后缀。

## 生物的栖息地痕迹

针对生物类提示词，从生物的栖息地反推体表痕迹。加入少量、具体、稀疏的痕迹；不要把痕迹变成装饰或满身覆盖。

- 森林：`dry leaf crumbs`、`seed husks`、`burr specks`、`tiny twig fragments`、`mud flecks`。
- 沙漠：`sand dust`、`cracked pads`、`sun-bleached fur tips`、`dry skin`、`wind-worn texture`。
- 雪地：`frost on whiskers`、`ice crystals`、`snow dust`、`compact winter fur`、`wind-burned ears`。
- 沼泽：`mud flecks`、`algae stains`、`reed fragments`、`wet fur clumps`、`dark damp skin`。
- 洞穴或峡谷：`flattened damp fur patches`、`moss traces`、`mud flecks`、`mineral dust`。

只有当栖息地痕迹能支撑主体时才使用它。把它放在靠近身体或材质标签的位置，不要让它变成独立的服装或道具。

## 结合原始素材写提示词

当手上有剧本或小说时：

- 让提示词扎根在原文证据上：地点类型、空间关系、场景目的、人物的进出需求、道具或环境证据，以及情绪的转折。
- 不要照抄原文长段落。把原文事实转译成视觉制片语言。
- 区分哪些是原文写明的，哪些是改编选择。
- 对于纯场景提示词，去掉人物和动作，但保留让动作得以发生的环境结构。

## 提示词编辑规则

- 只使用正面提示词。不要添加负面提示词或负面提示词区块。
- 不要加入 `no...`、`without...`、`avoid...`、`do not...` 这类否定表述，也不要写「不要」「不做」等中文对应说法。
- 当模型产出错误类别时，用更清晰的正面锚点、更强的位置安排、更具体的来源与材质语言，或替换含混词来修正它。
- 除用户明确提供外，不要添加固定的 Midjourney 参数后缀。
- 当用户说明格式固定时，原样保留他们给的参数后缀：词、顺序、拼写、空格都要一致；只编辑锁定后缀之前的提示词内容。
- 除用户确认其 Midjourney 版本支持外，避免不支持的语法。特别是默认不要使用 `::` 多重提示词权重、`--version` 或 `--v`。
- 文化特异性的物件要写得足够具体，避免被泛化替换。用来源、构造、年代和材质来写，而不是用宽泛的标签。
- 如果输出里丢了关键元素，就把它前移到更靠前的位置，并写成具体的视觉锚点。
- 如果提示词过长，就压缩：保留空间、光线、氛围、材质这几类锚点，以及用户最新一次的修正。

## 一致性检查清单

定稿前逐项检查：

- 参考名称及其译名、别名，在整条可复制提示词中（包括结构化字段）都已替换为具体的视觉描述。
- 景别与可见范围匹配：`medium shot` 不应带有全身、从头到脚、脚掌或完整腿部的要求。
- 姿态与动作词匹配：静态站立肖像应使用静止与平衡类锚点，而不是运动或赶路类锚点。
- 主体类型与解剖结构匹配：猴类生物应使用猴类面部锚点，而不是猿、人或无关动物的线索。
- 体型与比例匹配：纤细灵活的身体不应带有厚实胸膛、英雄式肌肉或宽厚肩部的标签。
- 服装逻辑与构造匹配：粗劣的仿兽装扮应使用粗糙材质与不规整的构造，而不是精致的时装或戏服词。
- 栖息地痕迹与环境匹配：森林、沙漠、雪地、沼泽、洞穴、峡谷的痕迹，不应无故跨栖息地挪用。
- 场景地理与光照、天气匹配：硬光沙漠不应带阴天湿岩的线索，雾气峡谷不应带热浪蒸腾的线索。
- 道具与载具符合使用方式：生存装备、武器、工具和机械应体现握持点、磨损规律、尺度和连接方式。
- 角色身份与服装、调度匹配：等级、阶层、仪式身份或劳动分工，应通过姿态、聚集方式、面料、五金件和位置体现出来。
- 生物尺度与环境交互匹配：大型生物应扰动地形或大气；小型生物应带有近距离的栖息地痕迹。
- 如果用户提供了锁定参数后缀，它保持完整无损。

## MD 文件维护

### 一个任务目标，一个 MD 文件

- 当用户说「生成提示词」或提出提示词生成需求时，针对该任务目标只交付**一个** MD 文件。
- 同一任务目标下的修订，直接在原有 MD 上更新，并保留文件名。针对材质、光照、构图、风格、细节的反馈，或退回早前版本的提示词，只要仍在打磨同一个预期交付物，就属于同一个任务。
- 只有当用户转向不同的任务目标时（例如换成另一个人物或另一个场景交付物），才新建一个命名有意义的 MD。保留前一个任务的文件。
- 不要自动生成 `prompt-v2.md` 这类编号版本、带时间戳的副本、备份 MD，或单独的迭代日志 MD。只有当用户明确要求时才新建文件；未经授权不要删除已有的历史文件。
- 当其他提示词工作流或模板建议自动建版本时，以这套用户自定义的文件策略为适用的输出约定。不要为同任务修订调用版本创建助手。

创建或更新任务 MD 时：

1. 编辑前先读当前的 MD。
2. 除用户要求新增章节外，只修改当前提示词及其简要说明。
3. 该任务的单个 MD 里只保留一条当前提示词，除非用户明确要求多个备选方案；仅有多方案本身并不需要额外文件。
4. 原样保留锁定的参数后缀。
5. 编辑后回读改动的行，核对确切措辞。
6. 排查风险残留：被弃用的触发词、负面提示词表述、矛盾的景别或姿态标签、不支持的语法、损坏的参数后缀。
7. 不要悄悄改动锁定的参数后缀。

## 仅为示例：从反馈到稳定标签

用户反馈：

```text
这个生物头上有小辫子，脸太像猿了，而且镜头应该拍到腰部的绑扎。
```

诊断：

- `rope-like hair` 或 `knots` 这类毛发词很可能触发了辫子。
- `heavy brow` 这类面部词很可能把脸推向猿类解剖结构。
- 全身类的表述与要求的中景构图相冲突。

更好的标签方向：

```text
medium shot, head to mid-thigh visible, hips visible, macaque-like face, flatter brow ridge, short monkey muzzle, eye catchlight, short wet fur clumps, flattened damp fur patches, mislearned leaf hip binding
```

本示例用来说明方法。不要把它涉及的主体、参数或具体标签当作默认值。

## 仅为示例：从 ShotDeck 风格字段到提示词锚点

参考字段：

```text
Tags: desert, dust, machine, worker, vehicle, extraction, hard sunlight, wide shot
Color: Warm, Desaturated, Tan, Brown
Frame Size: Extreme Wide Shot
Shot Type: 3 Shot
Lens Size: Long Lens
Composition: Center, Small Subject
Lighting: Hard light, High contrast
Lighting Type: Daylight
Set: Desert > Mining Site
```

可迁移的提示词方向：

```text
scene-only environmental film still, vast desaturated desert extraction site, powder sand and wind-cut ridges, small industrial machine centered far in the frame, tiny worker scale markers near the machinery, long-lens compression, hard daylight cutting through dust haze, high-contrast shadows under metal struts, warm tan brown palette, sparse tracks and sand abrasion, realistic production design
```

参考字段：

```text
Tags: robe, veil, respirator, gloves, walking, sand, serious, survival suit
Frame Size: Medium Shot
Composition: Center
Lighting: Soft light
Lighting Type: Daylight
```

可迁移的提示词方向：

```text
medium shot, desert survival traveler centered in frame, layered dust-colored robe, fitted breathing mask, sealed glove cuffs, wrapped head veil, sand caught in fabric folds, practical worn construction, guarded still posture, soft daylight through airborne dust, muted ochre grey palette
```

## 输出风格

编辑完成后在对话中回复时：

- 说明 MD 已更新。
- 只总结有实质意义的提示词改动。
- 提及任何兼容性修复，例如移除了不支持的提示词语法。
- 保持回答简短；以 MD 文件为准。
