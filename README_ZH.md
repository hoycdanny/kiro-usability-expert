# Kiro Usability Expert

[English](README.md) | [繁體中文](README_ZH.md) | [简体中文](README_CN.md) | [日本語](README_JP.md) | [한국어](README_KR.md)

> **語言支援說明**：README 提供 5 種語言，並刻意保持結構平行，改一份時容易同步其餘。Steering（領域知識）以繁體中文撰寫，每份開頭都有雙語用途註解與 English Summary 區塊。你不需要直接讀 steering——本 Power 會以你使用的語言回應。若遇到語言障礙，請開 issue。

把你的 IDE 變成遊戲可用性顧問。涵蓋新手引導（FTUE）評估、卡關與流失分析、遊戲 UI 啟發式、無障礙檢查、遙測埋點設計、真人 playtest 設計與報告交付——內含 **13** 份領域知識檔案與 **8** 份可載入範本。

**型態：Knowledge Base Power**（純知識層，無 MCP server，無外部依賴）。

**適用範圍：引擎與類型無關。** Unity、Unreal、Godot、Cocos、PixiJS、自研引擎；Web、行動、主機、PC、VR；任何遊戲類型，也適用於帶遊戲化元素的軟體。若某條建議只在特定引擎或類型成立，本 Power 會明說。

---

## ⚠️ 這個 Power 最重要的一件事

**AI 無法遊玩你的遊戲。**

它沒有手、沒有眼睛、沒有前庭系統、沒有肌肉記憶。它不會累，也不會在第十一次失敗後關掉遊戲。

所以本 Power 提供的是**評估框架與研究設計，不是真人測試的替代品**。這不是免責客套，而是決定輸出格式的技術事實。本 Power 的產出永遠是以下三類之一：

| 產出類型 | 說明 |
|---|---|
| **候選假設** | 「這裡可能有問題，理由是 X，需以 Y 方法驗證」 |
| **研究設計** | 「要回答這個問題：用什麼方法、招募誰、樣本多少、問什麼、記錄什麼」 |
| **可靜態判定的事實** | 「此設定不存在」「此字級為 14」「此行為未被埋點」 |

**永遠不是**「玩家會覺得困難」「這個手感不好」「這樣比較好玩」。

把這條邊界寫清楚，比多提供五十條啟發式更有價值。完整的能力邊界表見 [`POWER.md`](POWER.md)。

---

## 為什麼遊戲可用性不是軟體可用性

一般軟體裡，任何困難都是缺陷。遊戲裡，**困難可能就是產品**。

|  | 一般軟體 | 遊戲 |
|---|---|---|
| 困難的地位 | 一律是缺陷 | **可能就是產品** |
| 效率 | 越高越好 | 過高會摧毀體驗 |
| 資訊揭露 | 越清楚越好 | **刻意隱藏**是核心機制 |
| 時間壓力 | 應消除 | **刻意施加**是核心機制 |
| 失敗 | 應防止 | **必要**，是學習與張力的來源 |

所以第一步不是找困難，而是**分類**困難：

```
玩家在 X 處失敗／停滯／放棄
  ├─ 想做的事被介面、回饋或資訊阻擋
  │     → 無意的困難 = 可用性缺陷 ✅
  ├─ 知道要做什麼也知道怎麼做，技巧不足
  │     → 有意的困難 = 設計挑戰 ❌ 不是缺陷
  └─ 不知道自己做錯了什麼
        → 挑戰是有意的，但「無法辨識失敗原因」是缺陷
```

第三種是實務上最有價值的發現：**「難」沒問題，「不知道為什麼死」有問題。**

分類需要設計意圖，而設計意圖只存在於設計者腦中。所以本 Power 遇到意圖未確認時會**雙軌陳述**，不會猜。把刻意設計的挑戰誤報為缺陷，是最容易犯也最傷害可信度的錯誤；嚴重度 rubric 因此有一條硬規則：**意圖未確認的發現不得評為 P0。**

---

## 為什麼知識放在 Power 而不是 agent prompt

上游專案採兩層架構：**agent 是組織層**（誰做、何時做、用什麼 Contract 交付），**Power 是領域知識層**（這個領域實際上要怎麼正確做）。

原因是實證的：該專案的 `unity-team` 曾在 prompt 裡累積 **7 處實際不存在的 API**。手抄在 prompt 裡的知識會過時；放在 Power 裡才能獨立於任一專案持續維護。

所以本 repo 的內容不要複製回 agent prompt，agent 需要時會來讀。

---

## 內容

### 13 份 steering

Kiro 只在需要時載入對應的 steering，所以檔案切得細、職責單一。

| 檔案 | 職責 |
|---|---|
| **`usability-general.md`** | **入口，任何任務先讀。** 誠實邊界、有意／無意困難的分類、五階段流程、術語表、路由表 |
| **`verification-policy.md`** | **認知紀律。** 信心等級、來源權威順序、六級證據等級、必須真人驗證清單、禁止的推論型態、會過期斷言清單、業界流傳不可引用的數字 |
| `onboarding-evaluation.md` | FTUE 六段模型、引導是否有必要、認知負荷盤點、各種引導形式的代價、無提示複測設計 |
| `friction-analysis.md` | 八類摩擦分類與排除順序、**訊號歧義表**、14 項混淆變因、只有程式碼時能做什麼 |
| `ui-heuristics.md` | 世界層 vs 介面層、**Nielsen 十條逐條適用性判定**、遊戲專屬啟發式 G1–G16、UI 分類、評估執行程序 |
| `accessibility-review.md` | 法規／平台／指引三層區分、CVAA、EAA、WCAG、**為何沒有統一數值門檻**、逐障別檢查清單、自動化工具的限制 |
| `telemetry-instrumentation.md` | 埋點缺口盤點、可用性遙測 vs 商業遙測、共同必帶欄位、四組最小事件集、15 項常見埋點錯誤 |
| `localization-usability.md` | 文字膨脹、字串組合反模式、RTL、CJK 排版規則、字幕時長、**假本地化** |
| `playtest-protocol.md` | 方法選擇、**樣本量數學**、招募與篩選、主持腳本、**該避免的問法**、受控觀察標記 |
| `research-ethics-consent.md` | 十項必告知、**未成年受試者**、錄製分級、身心障礙受試者、NDA 與同意的張力 |
| `report-deliverables.md` | **三軸嚴重度 rubric**、**觀察／解釋／建議分離**、報告七章結構、13 項反模式 |
| `platform-requirements.md` | 三類要求的區分、可公開查證來源、**NDA 保密文件的處理方式**、書面問詢 |
| `language-zh-tw.md` | 語言選擇、術語處理、產出物語言規範 |

### 8 份可載入範本

`templates/` 內的檔案**確實存在**，不是規劃中的路徑。

| 檔案 | 用途 |
|---|---|
| `checklists/onboarding-review.json` | FTUE 六段靜態檢查清單 + 認知負荷盤點 |
| `checklists/ui-heuristic-evaluation.json` | 啟發式評估記錄表 |
| `checklists/accessibility-review.json` | 逐障別無障礙檢查清單（含分層標記） |
| `instrumentation/ftue-telemetry-schema.json` | 可用性遙測事件 schema |
| `protocols/moderated-playtest-script.md` | 主持腳本與觀察記錄表 |
| `protocols/consent-form-outline.md` | 知情同意書結構大綱 |
| `reports/usability-findings-report.json` | 發現清單的結構化交付格式 |
| `reports/severity-rubric.json` | 嚴重度三軸 rubric 與覆寫規則 |

> `consent-form-outline.md` 是**結構大綱，不是可直接使用的法律文件**，實際用詞須法務確認。

### 8 個 Workflow

新手引導評估 · 卡關與流失分析 · UI 啟發式評估 · 無障礙檢查 · 埋點設計 · 真人 playtest 設計 · 多語言可用性檢查 · 報告交付

逐步流程見 [`POWER.md`](POWER.md)。

---

## 設計特徵

### 每條會過期的斷言都標查核日期

當前查核日期：**2026-08-02**。維護清單見 `steering/verification-policy.md`。

信心等級沿用本系列 Power 的共同慣例：

| 等級 | 定義 |
|---|---|
| `HIGH` | 直接讀自官方一手來源，可公開取得並附連結 |
| `MEDIUM` | 可信但非一手，或一手來源存在但未讀到原文。**不可作為驗收判準** |
| `UNVERIFIED` | 業界流傳、行銷素材、部落格，或本 Power 的推論。**只能用來決定「該去查什麼」** |

### 明確列出業界流傳但不可引用的數字

這是本 Power 較特別的一節（`verification-policy.md`）。以下都標 `UNVERIFIED`：

- 「玩家在前 30／60 秒決定是否繼續玩」— 找不到一手研究
- 「D1 留存 X% 才算健康」— 基準依類型／平台／地區劇烈變動
- 「選項不要超過 7±2 個」— Miller (1956) 談的是短期記憶的 chunk 回憶容量，**不是選單設計法則**
- 「字級至少 X px 才可讀」— 取決於觀看距離、螢幕尺寸、對比、動態背景
- 「教學越短越好」— 與 Andersen 等人（CHI 2012）的實驗結論不符

### 六級證據等級隨每條發現一起走

`direct_observation` › `instrumented` › `self_report` › `artifact_inspection` › `inference` › `assumption`

三條界線：

1. **`artifact_inspection` 永遠無法產生體驗結論。** 讀程式碼知道教學不可跳過是事實；說「所以老玩家會覺得煩」是 `inference`
2. **`instrumented` 只能說發生了什麼，不能說為什麼**
3. **`self_report` 與 `direct_observation` 不一致時兩者都記。** 受試者說「還好」但重試了十一次，這個矛盾本身是最有價值的發現

### 嚴重度是評分出來的，不是感覺出來的

三軸（頻率 × 衝擊 × 可繞過性，各 1–3 分）映射到 `P0`–`P3`，另有三條覆寫規則：安全問題上調、法規或平台強制要求一律 P0、**意圖未確認者最高只能到 P1**。沒有記錄評分依據的嚴重度，視同沒有嚴重度。

---

## 安裝

Kiro → Powers 面板 → 安裝來源：

```
https://github.com/hoycdanny/kiro-usability-expert
```

安裝後應存在：

```
~/.kiro/powers/installed/kiro-usability-expert/
├── POWER.md
├── mcp.json          （空的 mcpServers，本 Power 無 MCP）
├── hooks/            （提交提示時的自動引導）
├── steering/         （13 份）
└── templates/        （8 份）
```

**無需其他前置作業。** 沒有 MCP server、沒有外部依賴、不需任何設定。

### 語言

本 Power 自動適應你使用的語言，無需設定。無法判斷時預設繁體中文。

若要固定語言，在專案的 `.kiro/steering/` 建立 `language-override.md`：

```markdown
---
inclusion: auto
---
# Language Override
- 所有回應一律使用英文。
```

---

## 獨立使用

不需要上游 multi-agent 專案。安裝後直接問：

- 「幫我評估這個遊戲的新手引導」→ Workflow 1
- 「玩家為什麼在第 3 關流失」→ Workflow 2（會先問你手上有什麼證據）
- 「檢查這個 UI 有沒有可用性問題」→ Workflow 3（會先問目標客群）
- 「我們要上 EU，無障礙要注意什麼」→ Workflow 4
- 「該埋什麼點才能分析卡關」→ Workflow 5
- 「幫我設計一次 playtest，要找幾個人」→ Workflow 6
- 「日文版版面跑掉了」→ Workflow 7
- 「幫我把這些發現整理成報告」→ Workflow 8

**它會先問你問題。** 目標客群、範圍、開發階段、手上有什麼證據、哪些困難是刻意的——這七項沒答案之前，任何結論都無效。

---

## 接進 multi-agent studio

1. **安裝** Power（見上）
2. **`.kiro/steering/global/powers-registry.md`**：在「Agent ↔ Power 對照表」加一列 `usability-tester` → `kiro-usability-expert`
3. **`usability-tester` 的 `.md`**：加「領域知識來源」章節 + 「任務領域 → steering 檔案」對照表，並寫明規範衝突優先順序：

   **實際觀察到的玩家行為 > 法規與平台強制要求 > 本 Power > 專案既有規範**

4. **刪掉 agent prompt 裡被本 Power 取代的手抄知識** — 這步最容易被跳過，不刪就等於留了第二份會過時的副本

### 交付給上游時的要求

| 要求 | 說明 |
|---|---|
| **結構化優先** | 用 `templates/reports/usability-findings-report.json` 的 schema |
| **`evidence_level` 必填** | 上游依此決定要不要把結論轉述給使用者 |
| **邊界照實轉述** | 無法遊玩、無法判定樂趣、無法給法律意見——**這些限制必須傳遞到最終使用者** |
| **未驗證項不可升級** | 上游不得把 `inference` 轉述成事實 |

### 驗證整合是否成功

用 subagent 委派 `usability-tester` 做一次診斷任務，要它回報讀了哪些 steering、並引用其中一句具體內容。

**答不出具體內容就是沒真的讀到。**

---

## 開發

本 repo 附帶結構驗證測試，檢查本 Power 自身的一致性：每份 steering 是否都登記在 `POWER.md`、五份 README 是否互相連結、被引用的 template 路徑是否存在、受控詞彙是否同步。

```bash
npm install
npm test          # vitest --run
npm run typecheck # tsc --noEmit
```

詳見 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

---

## 維護

本 Power 的內容會過期。維護時：

1. 重讀 `steering/verification-policy.md` 的斷言清單
2. 逐條重新查證一手來源，更新查核日期
3. **逾 12 個月未重查者降級為 `UNVERIFIED`**
4. 特別注意高過期風險項：
   - **EAA 對電子遊戲的適用性**（各成員國轉換與執法實務仍在演變）
   - **Accessible Games Initiative 標籤**（數量與定義會擴充）
   - **Game Accessibility Guidelines 條目**（該站無版本號與變更記錄，須逐次重讀）
   - **平台公開文件的具體數值**（觸控目標尺寸、安全區等）
5. 更新 `CHANGELOG.md`

---

## 相關

- 上游專案：[kiro-multi-agent-game-studio](https://github.com/hoycdanny/kiro-multi-agent-game-studio)
- 同系列 Knowledge Base Power：[`kiro-gaming-wallet-expert`](https://github.com/hoycdanny/kiro-gaming-wallet-expert) · [`kiro-slot-game-expert`](https://github.com/hoycdanny/kiro-slot-game-expert) · [`kiro-fish-game-expert`](https://github.com/hoycdanny/kiro-fish-game-expert)

## License

MIT
