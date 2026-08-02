# Kiro Usability Expert

[English](README.md) | [繁體中文](README_ZH.md) | [简体中文](README_CN.md) | [日本語](README_JP.md) | [한국어](README_KR.md)

> **语言支持说明**：README 提供 5 种语言，并刻意保持结构平行，改一份时容易同步其余。Steering（领域知识）以繁体中文撰写，每份开头都有双语用途注解与 English Summary 区块。你不需要直接阅读 steering——本 Power 会以你使用的语言回应。若遇到语言障碍，请提交 issue。

把你的 IDE 变成游戏可用性顾问。涵盖新手引导（FTUE）评估、卡关与流失分析、游戏 UI 启发式、无障碍检查、埋点设计、真人 playtest 设计与报告交付——内含 **13** 份领域知识文件与 **8** 份可加载模板。

**类型：Knowledge Base Power**（纯知识层，无 MCP server，无外部依赖）。

**适用范围：与引擎和品类无关。** Unity、Unreal、Godot、Cocos、PixiJS、自研引擎；Web、移动、主机、PC、VR；任何游戏品类，也适用于带游戏化元素的软件。若某条建议只在特定引擎或品类成立，本 Power 会明确说明。

---

## ⚠️ 这个 Power 最重要的一件事

**AI 无法试玩你的游戏。**

它没有手、没有眼睛、没有前庭系统、没有肌肉记忆。它不会累，也不会在第十一次失败后关掉游戏。

所以本 Power 提供的是**评估框架与研究设计，不是真人测试的替代品**。这不是免责客套，而是决定输出格式的技术事实。本 Power 的产出永远是以下三类之一：

| 产出类型 | 说明 |
|---|---|
| **候选假设** | 「这里可能有问题，理由是 X，需以 Y 方法验证」 |
| **研究设计** | 「要回答这个问题：用什么方法、招募谁、样本多少、问什么、记录什么」 |
| **可静态判定的事实** | 「此设置不存在」「此字号为 14」「此行为未被埋点」 |

**永远不是**「玩家会觉得困难」「这个手感不好」「这样更好玩」。

把这条边界写清楚，比多提供五十条启发式更有价值。完整的能力边界表见 [`POWER.md`](POWER.md)。

---

## 为什么游戏可用性不是软件可用性

一般软件里，任何困难都是缺陷。游戏里，**困难可能就是产品**。

|  | 一般软件 | 游戏 |
|---|---|---|
| 困难的地位 | 一律是缺陷 | **可能就是产品** |
| 效率 | 越高越好 | 过高会摧毁体验 |
| 信息披露 | 越清楚越好 | **刻意隐藏**是核心机制 |
| 时间压力 | 应消除 | **刻意施加**是核心机制 |
| 失败 | 应防止 | **必要**，是学习与张力的来源 |

所以第一步不是找困难，而是**分类**困难：

```
玩家在 X 处失败／停滞／放弃
  ├─ 想做的事被界面、反馈或信息阻挡
  │     → 无意的困难 = 可用性缺陷 ✅
  ├─ 知道要做什么也知道怎么做，技巧不足
  │     → 有意的困难 = 设计挑战 ❌ 不是缺陷
  └─ 不知道自己做错了什么
        → 挑战是有意的，但「无法辨识失败原因」是缺陷
```

第三种是实务上最有价值的发现：**「难」没问题，「不知道为什么死」有问题。**

分类需要设计意图，而设计意图只存在于设计者脑中。所以本 Power 遇到意图未确认时会**双轨陈述**，不会猜。把刻意设计的挑战误报为缺陷，是最容易犯也最伤害可信度的错误；严重度 rubric 因此有一条硬规则：**意图未确认的发现不得评为 P0。**

---

## 为什么知识放在 Power 而不是 agent prompt

上游项目采用两层架构：**agent 是组织层**（谁做、何时做、用什么 Contract 交付），**Power 是领域知识层**（这个领域实际上要怎么正确做）。

原因是实证的：该项目的 `unity-team` 曾在 prompt 里累积 **7 处实际不存在的 API**。手抄在 prompt 里的知识会过时；放在 Power 里才能独立于任一项目持续维护。

所以本 repo 的内容不要复制回 agent prompt，agent 需要时会来读。

---

## 内容

### 13 个 steering

Kiro 只在需要时加载对应的 steering，所以文件切得细、职责单一。

| 文件 | 职责 |
|---|---|
| **`usability-general.md`** | **入口，任何任务先读。** 诚实边界、有意／无意困难的分类、五阶段流程、术语表、路由表 |
| **`verification-policy.md`** | **认知纪律。** 信心等级、来源权威顺序、六级证据等级、必须真人验证清单、禁止的推论型态、会过期断言清单、业界流传不可引用的数字 |
| `onboarding-evaluation.md` | FTUE 六段模型、引导是否有必要、认知负荷盘点、各种引导形式的代价、无提示复测设计 |
| `friction-analysis.md` | 八类摩擦分类与排除顺序、**信号歧义表**、14 项混淆变因、只有代码时能做什么 |
| `ui-heuristics.md` | 世界层 vs 界面层、**Nielsen 十条逐条适用性判定**、游戏专属启发式 G1–G16、UI 分类、评估执行程序 |
| `accessibility-review.md` | 法规／平台／指引三层区分、CVAA、EAA、WCAG、**为何没有统一数值门槛**、逐障别检查清单、自动化工具的限制 |
| `telemetry-instrumentation.md` | 埋点缺口盘点、可用性埋点 vs 商业埋点、共同必带字段、四组最小事件集、15 项常见埋点错误 |
| `localization-usability.md` | 文字膨胀、字符串组合反模式、RTL、CJK 排版规则、字幕时长、**伪本地化** |
| `playtest-protocol.md` | 方法选择、**样本量数学**、招募与筛选、主持脚本、**该避免的问法**、受控观察标记 |
| `research-ethics-consent.md` | 十项必告知、**未成年受试者**、录制分级、身心障碍受试者、NDA 与同意的张力 |
| `report-deliverables.md` | **三轴严重度 rubric**、**观察／解释／建议分离**、报告七章结构、13 项反模式 |
| `platform-requirements.md` | 三类要求的区分、可公开查证来源、**NDA 保密文件的处理方式**、书面问询 |
| `language-zh-tw.md` | 语言选择、术语处理、产出物语言规范 |

### 8 份可加载模板

`templates/` 内的文件**确实存在**，不是规划中的路径。

| 文件 | 用途 |
|---|---|
| `checklists/onboarding-review.json` | FTUE 六段静态检查清单 + 认知负荷盘点 |
| `checklists/ui-heuristic-evaluation.json` | 启发式评估记录表 |
| `checklists/accessibility-review.json` | 逐障别无障碍检查清单（含分层标记） |
| `instrumentation/ftue-telemetry-schema.json` | 可用性埋点事件 schema |
| `protocols/moderated-playtest-script.md` | 主持脚本与观察记录表 |
| `protocols/consent-form-outline.md` | 知情同意书结构大纲 |
| `reports/usability-findings-report.json` | 发现清单的结构化交付格式 |
| `reports/severity-rubric.json` | 严重度三轴 rubric 与覆写规则 |

> `consent-form-outline.md` 是**结构大纲，不是可直接使用的法律文件**，实际用词须法务确认。

### 8 个 Workflow

新手引导评估 · 卡关与流失分析 · UI 启发式评估 · 无障碍检查 · 埋点设计 · 真人 playtest 设计 · 多语言可用性检查 · 报告交付

逐步流程见 [`POWER.md`](POWER.md)。

---

## 设计特征

### 每条会过期的断言都标注查核日期

当前查核日期：**2026-08-02**。维护清单见 `steering/verification-policy.md`。

信心等级沿用本系列 Power 的共同惯例：

| 等级 | 定义 |
|---|---|
| `HIGH` | 直接读自官方一手来源，可公开取得并附链接 |
| `MEDIUM` | 可信但非一手，或一手来源存在但未读到原文。**不可作为验收判准** |
| `UNVERIFIED` | 业界流传、营销素材、博客，或本 Power 的推论。**只能用来决定「该去查什么」** |

### 明确列出业界流传但不可引用的数字

这是本 Power 较特别的一节（`verification-policy.md`）。以下都标 `UNVERIFIED`：

- 「玩家在前 30／60 秒决定是否继续玩」— 找不到一手研究
- 「D1 留存 X% 才算健康」— 基准依品类／平台／地区剧烈变动
- 「选项不要超过 7±2 个」— Miller (1956) 谈的是短期记忆的 chunk 回忆容量，**不是菜单设计法则**
- 「字号至少 X px 才可读」— 取决于观看距离、屏幕尺寸、对比、动态背景
- 「教学越短越好」— 与 Andersen 等人（CHI 2012）的实验结论不符

### 六级证据等级随每条发现一起走

`direct_observation` › `instrumented` › `self_report` › `artifact_inspection` › `inference` › `assumption`

三条界线：

1. **`artifact_inspection` 永远无法产生体验结论。** 读代码知道教学不可跳过是事实；说「所以老玩家会觉得烦」是 `inference`
2. **`instrumented` 只能说发生了什么，不能说为什么**
3. **`self_report` 与 `direct_observation` 不一致时两者都记。** 受试者说「还好」但重试了十一次，这个矛盾本身是最有价值的发现

### 严重度是评分出来的，不是感觉出来的

三轴（频率 × 冲击 × 可绕过性，各 1–3 分）映射到 `P0`–`P3`，另有三条覆写规则：安全问题上调、法规或平台强制要求一律 P0、**意图未确认者最高只能到 P1**。没有记录评分依据的严重度，视同没有严重度。

---

## 安装

Kiro → Powers 面板 → 安装来源：

```
https://github.com/hoycdanny/kiro-usability-expert
```

安装后应存在：

```
~/.kiro/powers/installed/kiro-usability-expert/
├── POWER.md
├── mcp.json          （空的 mcpServers，本 Power 无 MCP）
├── hooks/            （提交提示时的自动引导）
├── steering/         （13 份）
└── templates/        （8 份）
```

**无需其他前置作业。** 没有 MCP server、没有外部依赖、不需任何配置。

### 语言

本 Power 自动适应你使用的语言，无需配置。无法判断时默认繁体中文。

若要固定语言，在项目的 `.kiro/steering/` 建立 `language-override.md`：

```markdown
---
inclusion: auto
---
# Language Override
- 所有回应一律使用英文。
```

---

## 独立使用

不需要上游 multi-agent 项目。安装后直接问：

- 「帮我评估这个游戏的新手引导」→ Workflow 1
- 「玩家为什么在第 3 关流失」→ Workflow 2（会先问你手上有什么证据）
- 「检查这个 UI 有没有可用性问题」→ Workflow 3（会先问目标用户群）
- 「我们要上 EU，无障碍要注意什么」→ Workflow 4
- 「该埋什么点才能分析卡关」→ Workflow 5
- 「帮我设计一次 playtest，要找几个人」→ Workflow 6
- 「日文版版面跑掉了」→ Workflow 7
- 「帮我把这些发现整理成报告」→ Workflow 8

**它会先问你问题。** 目标用户群、范围、开发阶段、手上有什么证据、哪些困难是刻意的——这七项没答案之前，任何结论都无效。

---

## 接入 multi-agent studio

1. **安装** Power（见上）
2. **`.kiro/steering/global/powers-registry.md`**：在「Agent ↔ Power 对照表」加一列 `usability-tester` → `kiro-usability-expert`
3. **`usability-tester` 的 `.md`**：加「领域知识来源」章节 + 「任务领域 → steering 文件」对照表，并写明规范冲突优先顺序：

   **实际观察到的玩家行为 > 法规与平台强制要求 > 本 Power > 项目既有规范**

4. **删掉 agent prompt 里被本 Power 取代的手抄知识** — 这步最容易被跳过，不删就等于留了第二份会过时的副本

### 交付给上游时的要求

| 要求 | 说明 |
|---|---|
| **结构化优先** | 用 `templates/reports/usability-findings-report.json` 的 schema |
| **`evidence_level` 必填** | 上游依此决定要不要把结论转述给用户 |
| **边界照实转述** | 无法试玩、无法判定乐趣、无法给法律意见——**这些限制必须传递到最终用户** |
| **未验证项不可升级** | 上游不得把 `inference` 转述成事实 |

### 验证整合是否成功

用 subagent 委派 `usability-tester` 做一次诊断任务，要它回报读了哪些 steering、并引用其中一句具体内容。

**答不出具体内容就是没真的读到。**

---

## 开发

本 repo 附带结构验证测试，检查本 Power 自身的一致性：每份 steering 是否都登记在 `POWER.md`、五份 README 是否互相链接、被引用的 template 路径是否存在、受控词汇是否同步。

```bash
npm install
npm test          # vitest --run
npm run typecheck # tsc --noEmit
```

详见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

---

## 维护

本 Power 的内容会过期。维护时：

1. 重读 `steering/verification-policy.md` 的断言清单
2. 逐条重新查证一手来源，更新查核日期
3. **逾 12 个月未重查者降级为 `UNVERIFIED`**
4. 特别注意高过期风险项：
   - **EAA 对电子游戏的适用性**（各成员国转换与执法实务仍在演变）
   - **Accessible Games Initiative 标签**（数量与定义会扩充）
   - **Game Accessibility Guidelines 条目**（该站无版本号与变更记录，须逐次重读）
   - **平台公开文件的具体数值**（触控目标尺寸、安全区等）
5. 更新 `CHANGELOG.md`

---

## 相关

- 上游项目：[kiro-multi-agent-game-studio](https://github.com/hoycdanny/kiro-multi-agent-game-studio)
- 同系列 Knowledge Base Power：[`kiro-gaming-wallet-expert`](https://github.com/hoycdanny/kiro-gaming-wallet-expert) · [`kiro-slot-game-expert`](https://github.com/hoycdanny/kiro-slot-game-expert) · [`kiro-fish-game-expert`](https://github.com/hoycdanny/kiro-fish-game-expert)

## License

MIT
