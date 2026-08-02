# Changelog

本檔記錄本 Power 的版本變更。格式參考 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.1.0/)。

**維護提醒**：本 Power 的內容含會過期的外部斷言。每次改版都應重新查核 `steering/verification-policy.md` 第 8 節的清單，並更新各檔案的查核日期。

---

## [1.1.0] — 2026-08-02

補齊多語系文件與專案架構，對齊 `kiro-unity-accelerator`／`kiro-slot-game-expert`／`kiro-fish-game-expert` 的實際 repo 房規。

### 新增

**多語系 README（5 種語言）**

- `README.md`（英文，正典版）
- `README_ZH.md`（繁體中文）
- `README_CN.md`（简体中文）
- `README_JP.md`（日本語）
- `README_KR.md`（한국어）

五份刻意保持**結構平行**。每份第 2 行為完整雙向語言切換列。每份都必須帶：與檔案系統一致的 steering／範本數量、信心等級與證據等級詞彙、嚴重度尺度、CVAA／EAA／WCAG、查核日期、「AI 無法遊玩」邊界，以及 Miller 7±2 與 Andersen 教學複雜度兩項糾正。

**Steering 雙語標頭（13 份全部）**

- `<!-- File Purpose / 本檔案用途: <EN> / <中文> -->`（Unity accelerator 慣例，其 CONTRIBUTING 明文要求）
- `> **English Summary**:` 區塊（wallet expert 慣例，因本 Power 的 steering 本體為繁體中文，英文讀者需要實質導引與邊界說明）

**Hooks**

- `hooks/usability-expert-guidance.json`（v1 schema，`UserPromptSubmit` + `agent`）
- `hooks/pre-usability-tool.kiro.hook`（舊版格式，`promptSubmit` + `askAgent`）

兩份內容一致，注入四條不可協商規則、完整 steering 路由表、6 條紅線、10 條主動警告。

**結構驗證測試（vitest + fast-check，101 項）**

- `tests/readme-i18n.test.ts` — 五語 README 的切換列雙向完整性（property-based）、數量與檔案系統一致、必備詞彙與邊界聲明
- `tests/steering-registration.test.ts` — 每份 steering 都登記在 POWER.md（雙向）、frontmatter、雙語標頭、English Summary 長度、邊界章節
- `tests/power-md-structure.test.ts` — frontmatter 欄位、必備章節、Workflow 與 References 連續編號、範本引用完整性
- `tests/template-validity.test.ts` — JSON 可解析、`template_id` 與檔名相符、受控詞彙與 `verification-policy.md` 同步、嚴重度分數帶無重疊無缺口、**範例的 severity 與其三軸分數一致**
- `tests/hook-steering-sync.test.ts` — 兩份 hook 的 prompt 完全一致、路由表與檔案系統雙向相符、hook 內的斷言有 steering 支撐
- `tests/reference-entry-validity.test.ts` — 參考來源皆 https、無 placeholder、查核日期一致、斷言清單帶信心等級
- `tests/helpers.ts` — 受控詞彙的單一來源（`EVIDENCE_LEVELS`、`CONFIDENCE_LEVELS`、`SEVERITY_LEVELS`、`EXPECTED_READMES`）

**建置與社群檔**

- `package.json`、`tsconfig.json`、`vitest.config.ts`
- `CONTRIBUTING.md`（含 Multilingual READMEs 條目與 claims/sources 規範）
- `CODE_OF_CONDUCT.md`

### 變更

- **`POWER.md` 新增三節**：「Hooks」、「語言與文件結構」、「開發與自我驗證」
- **修正 `POWER.md` 關於 hooks 的錯誤敘述**。1.0.0 稱「刻意不附 `hooks/`」，理由是 subagent 不觸發 hooks。該推論有誤：房規中的 hook 用 `UserPromptSubmit` + `agent`（注入靜態提示），不是 preToolUse 守衛，且在直接互動使用時確實生效。現改為附上 hooks，並明確區分兩種生效範圍：直接互動時生效、subagent 委派時不生效，Steering-First 仍須靠 POWER.md 自律
- `.gitignore` 補上 `coverage/`、`.vitest/`、`*.tsbuildinfo`
- 修正 Andersen et al. CHI 2012 PDF 連結為 https（原 http；已實測該主機支援 https 且 http 會 301 至 https）
- `templates/reports/usability-findings-report.json`：修正 A11Y-004 範例的內部矛盾（三軸總分 7 卻標 P0），改為 P1 並將覆寫觸發條件獨立為 `escalation_condition`

### 驗證

- 101 項測試全數通過，`tsc --noEmit` 無錯
- 以**變異測試**確認測試具備偵錯能力：分別破壞 README 切換列、steering 註冊、範例嚴重度一致性、English Summary，四項變異全部被對應測試攔截，還原後恢復全綠

---

## [1.0.0] — 2026-08-02

首個完整版本。從骨架補完為可用的 Knowledge Base Power。

### 新增

**13 份 steering 指引**

- `usability-general.md` — 入口指引。誠實邊界、有意／無意困難的分類方法論、五階段評估流程、階段一必問七項、8 條基準原則、任務領域路由表、術語表
- `verification-policy.md` — 認知紀律。三級信心等級、來源權威順序、六級證據等級受控詞彙、主張與最低證據對照、必須真人驗證清單、意圖判定邊界、禁止的推論型態、會過期斷言清單、業界流傳不可引用的數字、查證 SOP
- `onboarding-evaluation.md` — FTUE 六段模型、引導必要性判定、認知負荷可靜態盤點量、10 種引導形式的代價、靜態檢查清單、無提示複測設計、12 項反模式
- `friction-analysis.md` — 8 類摩擦分類與排除順序、訊號歧義表、14 項混淆變因、六步分析流程、只有程式碼時的可靜態盤點項
- `ui-heuristics.md` — 世界層與介面層的區分、Nielsen 十條逐條適用性判定、遊戲專屬啟發式 G1–G16、UI 四分類、啟發式評估八步程序、靜態檢查清單
- `accessibility-review.md` — 法規/平台/指引三層區分、CVAA/EAA/WCAG、為何沒有統一數值門檻、逐障別檢查清單、自動化工具的限制、必須真人與輔具實測清單、11 項常見誤解
- `telemetry-instrumentation.md` — 埋點缺口盤點、可用性遙測與商業遙測的差別、schema 命名慣例、11 項共同必帶欄位、4 組最小事件集、15 項常見埋點錯誤、上線前驗證
- `localization-usability.md` — 文字長度變化、字串組合反模式、RTL、字型與 CJK 排版規則、字幕時長、假本地化測試法、其他地區化項目
- `playtest-protocol.md` — 研究問題四條件、方法選擇表、標準化問卷與各自限制、樣本量數學、招募與篩選、主持腳本、該避免的問法與中性追問句型庫、受控事件標記
- `research-ethics-consent.md` — 知情同意十項必告知、有效同意四條件、未成年受試者的額外要求、錄製分級、身心障礙受試者、NDA 與同意的張力、照顧義務、報酬
- `report-deliverables.md` — 交付物三判準、嚴重度三軸 rubric 與三條覆寫規則、觀察/解釋/建議三段式、報告七章結構、結構化輸出欄位、13 項反模式、與上游 agent 的對接
- `platform-requirements.md` — 三類要求的區分、可公開查證來源、NDA 保密文件的處理方式、書面問詢、跨平台常見項目、常見漏檢
- `language-zh-tw.md` — 語言選擇規則、術語處理、產出物的語言規範

**8 份可載入範本**

- `templates/checklists/onboarding-review.json`
- `templates/checklists/ui-heuristic-evaluation.json`
- `templates/checklists/accessibility-review.json`
- `templates/instrumentation/ftue-telemetry-schema.json`
- `templates/protocols/moderated-playtest-script.md`
- `templates/protocols/consent-form-outline.md`
- `templates/reports/usability-findings-report.json`
- `templates/reports/severity-rubric.json`

**POWER.md**

- frontmatter（`name` / `displayName` / `description` / `keywords`）
- 架構分層與七條核心原則
- 能力邊界（做不到 15 項、做得到的三類產出）
- Core Behaviors（語言、Steering-First、自動啟用、意圖判定紀律、標註紀律、誠實回報證據上限）
- Onboarding 七步
- Steering 索引含 trigger
- 8 個 Workflow
- Templates 對照表
- Error Handling 16 項情境
- 規範衝突優先順序
- References 24 項，全部標查核日期與驗證狀態

**其他**

- `mcp.json`（空的 `mcpServers`，本 Power 為純知識層）
- `CHANGELOG.md`

### 變更

- `README.md` 從「建置規格」改寫為正式說明文件
- steering 檔案數自原規劃的 8 份擴充為 13 份，新增 `telemetry-instrumentation.md`（摩擦分析的前置條件）、`localization-usability.md`、`research-ethics-consent.md`、`report-deliverables.md`、`platform-requirements.md`

### 設計決策

- **引擎與類型無關**：不綁定任何引擎或遊戲類型。若某條建議只在特定情境成立，明確標示
- **不引用主機認證文件內容**：屬 NDA 保密範圍，本 Power 不持有、不引用、不推測

### 已知限制

以下項目標為 `MEDIUM` 或 `UNVERIFIED`，是後續版本的改善目標：

- 遊戲情境下的問題發現率 `p` 分佈（`UNVERIFIED`，未找到針對遊戲的研究）
- EAA 對電子遊戲的適用性，特別是遊戲內商店是否觸發電商要求（`UNVERIFIED`，無穩定判例）
- WCAG 2.3.1 閃爍內容的具體閾值（本 Power 刻意不引用二手簡化數字）
- 色覺異常盛行率（`MEDIUM`，未查證流行病學一手來源）
- `ui-heuristics.md` 第 3.2 節的遊戲啟發式為改寫版，非 Pinelle 等人原文措辭
- diegetic/non-diegetic/spatial/meta 四分類的原始出處（`MEDIUM`，未讀到全文）
- 各語言的完整排版規則僅涵蓋 CJK 常見項；泰文、印度系文字、阿拉伯文連字規則未涵蓋
- 未逐遊戲類型收錄類型專屬的 UI 慣例

---

## [0.1.0] — 初始骨架

### 新增

- `README.md`（建置規格）
- `POWER.md`（骨架，含 TODO）
- 8 份 steering 佔位檔（僅含職責說明與 TODO）
- `LICENSE`（MIT）
- `.gitignore`
