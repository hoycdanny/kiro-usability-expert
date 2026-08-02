---
inclusion: auto
---

# 驗證政策

<!-- File Purpose / 本檔案用途: Epistemic discipline: confidence levels, evidence levels, forbidden inferences / 認知紀律，含信心等級、六級證據等級、必須真人驗證清單、禁止的推論型態與會過期斷言清單 -->

> **English Summary**: **Takes precedence over every other file in this Power.** Defines the three confidence levels (`HIGH` / `MEDIUM` / `UNVERIFIED`), the six evidence levels that travel with each finding, which conclusions can never be reached without human testing, the inference patterns that are forbidden even when the conclusion happens to be right, the register of claims that expire with their checked dates, and the industry folklore numbers that must not be cited as fact.

本指引定義本 Power 的認知紀律：**什麼結論可以從什麼證據得出、什麼必須由真人驗證、每條斷言該怎麼標註**。

**本指引優先於本 Power 的所有其他指引。** 若其他 steering 給出某個具體數字或門檻，而本指引要求該類斷言必須標註信心等級，則以本指引為準。可用性評估最常見的失敗不是漏了某條啟發式，而是**把推論當成觀察、把偏好當成缺陷、把單一受試者的一句話當成結論**。

> 本指引內容查核日期：**2026-08-02**。第 8 節列出會隨時間過期的斷言，逾期未重新查核者應降級為 `UNVERIFIED`。

---

## 1. 資料信心等級

沿用本系列 Power 的三級制。**引用任何數字或規則前必須先確認其信心等級，並在輸出中標示。**

| 等級 | 定義 | 可以怎麼用 |
|------|------|-----------|
| `HIGH` | 直接讀自官方一手來源（法規原文、標準文本、監管機關或平台官方頁面、經同儕審查的論文），且來源可公開取得並附連結 | 可作為設計依據與驗收判準 |
| `MEDIUM` | 來自可信但非一手的來源（法律事務所分析、產業媒體一致報導、官方文件的間接引述），或一手來源存在但本 Power 未實際讀到原文 | 可用於規劃與風險提示，**不可作為驗收判準**。輸出時必須同時給出查證路徑 |
| `UNVERIFIED` | 業界流傳、供應商行銷素材、部落格、彙總網站，或本 Power 的推論 | **只能用來決定「該去查什麼」，不能用來填值。** 引用時必須明示未查證 |

### 升級途徑

| 從 | 到 | 唯一有效途徑 |
|----|----|-------------|
| `UNVERIFIED` | `MEDIUM` | 找到可信的次級來源，且該來源明確指向一手出處 |
| `MEDIUM` | `HIGH` | **讀到一手原文**並記錄條號／章節／發布日期／URL |
| 任何等級 | `HIGH`（平台不公開文件） | 取得平台方或監管機關的**書面**回覆。口頭確認、業務窗口保證、同業經驗都不構成 `HIGH`，見 `platform-requirements.md` |

不要用產業部落格、彙總網站或另一個 AI 的輸出升級信心等級。

---

## 2. 來源權威順序

發生衝突時，由高至低採信：

1. **受測產品的實際行為**（真人觀察到的、或可重現的錄影／遙測）
2. **法規原文與強制性標準**（CVAA、EAA／EN 301 549、WCAG 的法定引用）
3. **平台方官方文件**（主機廠、行動商店、瀏覽器供應商的公開開發者文件）
4. **產業指引**（Game Accessibility Guidelines、Xbox Accessibility Guidelines 等，非強制）
5. **經同儕審查的學術文獻**（CHI、CHI PLAY、FDG、DiGRA 等）
6. **本專案既有規範與設計文件**
7. **產業媒體與從業者經驗分享**

> 第 1 項在最上面是刻意的。**任何指引與實際觀察到的玩家行為衝突時，以觀察為準。** 指引描述的是通常情況，受測產品是特例。

第 4 與第 5 的相對順序視問題而定：**「該做什麼」**（設計決策）優先採信產業指引，**「這樣做有什麼效果」**（因果主張）優先採信學術文獻。

---

## 3. 證據等級制度

這是本 Power 的核心機制。**每一條發現（finding）都必須標註 `evidence_level`。** 受控詞彙如下，由強至弱：

| `evidence_level` | 取得方式 | 能支持的主張 | 不能支持的主張 |
|-----------------|---------|-------------|---------------|
| `direct_observation` | 真人 playtest 的觀察記錄或錄影 | 「N 位受試者中有 M 位在 X 處停滯／失敗／放棄」 | 「玩家普遍如此」（樣本量問題）、「因為 Y 所以卡住」（原因需另證） |
| `instrumented` | 遙測資料、漏斗、A/B 測試 | 「某步驟的完成率為 X%」「A 組完成率高於 B 組，效果量 Y」 | 「玩家覺得困難」（資料不含主觀感受）、任何未被埋點的行為 |
| `self_report` | 訪談、問卷（SUS／PXI 等） | 「受試者自述的感受與評分」 | 「受試者實際的行為」（自述與行為經常不一致） |
| `artifact_inspection` | 靜態檢視程式碼、設定檔、截圖、UI 規格、關卡資料 | 「此設定不存在」「此文字字級為 X」「此流程沒有跳過選項」 | **任何關於玩家體驗、難度感受、是否卡關的主張** |
| `inference` | 由上述任一項推導 | 「候選假設」 | 任何被當成結論陳述的內容 |
| `assumption` | 無證據，僅領域經驗 | 「值得優先驗證的方向」 | 什麼都不能支持 |

### 三個必須內化的界線

**一、`artifact_inspection` 永遠無法產生體驗結論。** 讀了程式碼知道教學不可跳過，這是事實；說「所以老玩家會覺得煩」是 `inference`。前者可寫進報告的「觀察」欄，後者只能寫進「假設」欄。

**二、`instrumented` 只能告訴你發生了什麼，不能告訴你為什麼。** 見 `friction-analysis.md` 第 3 節的訊號歧義表。

**三、`self_report` 與 `direct_observation` 不一致時，兩者都要記錄，不要挑一個。** 受試者說「還好」但重試了 11 次，這個矛盾本身是最有價值的發現。

---

## 4. 主張類型 → 最低證據要求

| 想主張的內容 | 最低要求 | 常見的錯誤做法 |
|-------------|---------|--------------|
| 「這裡有可用性問題」 | `direct_observation` 或 `instrumented` | 只靠 `artifact_inspection` 就斷定 |
| 「這是設計缺陷，不是刻意的難度」 | **設計者的確認**（見第 6 節） | 由 agent 自行判定意圖 |
| 「N% 的玩家受影響」 | `instrumented`，且需說明母體與時間範圍 | 用 5 人樣本推百分比 |
| 「改成 X 會改善」 | 前後對照的 `instrumented` 或 `direct_observation` | 只給建議，沒有驗收判準 |
| 「這違反無障礙要求」 | 引用具名條文 + `artifact_inspection` 或輔具實測 | 泛稱「不符無障礙」而不指出依據 |
| 「這違反平台認證要求」 | 平台官方文件條號，或平台方書面回覆 | 引用來源不明的「聽說主機廠會退件」 |
| 「這個問題比那個嚴重」 | 依 `report-deliverables.md` 的嚴重度 rubric 逐項評分 | 憑感覺排序 |
| 「玩家不喜歡」 | `self_report`，且需區分「不喜歡」與「不會用」 | 把偏好當缺陷 |

---

## 5. 絕對必須真人驗證的清單

以下結論**在任何情況下都不能只靠靜態分析或遙測得出**。本 Power 遇到這些問題時，正確輸出是「這是需要真人驗證的項目 + 建議的驗證方法 + 樣本與情境要求」，不是結論。

| 項目 | 為什麼 |
|------|--------|
| 教學／引導是否真的讓玩家學會 | 「看過」不等於「學會」。唯一判準是**移除引導後玩家能否執行**，必須實測 |
| 難度曲線是否恰當 | 恰當性依目標客群的既有技能而定，同一條曲線對不同群體結論相反 |
| 操作手感（game feel）、輸入延遲的可感知程度 | 感知門檻有個體差異，且與畫面、音效、震動耦合，無法由參數推論 |
| 文字是否易讀（在實際渲染環境下） | 字級數值不等於可讀性。背景、動態、壓縮、螢幕尺寸與觀看距離都會改變結果 |
| 顏色是否可區分 | 模擬器只能篩出明顯問題。實際可區分性須由色覺異常受試者確認 |
| 字幕是否跟得上 | 需實際觀看，涉及語速、換行、停留時間與畫面資訊競爭 |
| 輔具（螢幕閱讀器、切換式開關、眼動、單手控制器）是否可用 | 必須以該輔具實際完成任務。宣稱「支援」不構成證據 |
| 認知負荷是否過高 | 可用 NASA-TLX 等工具量測，但仍屬 `self_report`，需搭配行為觀察 |
| 是否「有趣」 | 超出可用性範疇。本 Power 不做樂趣判定，見 `usability-general.md` 第 2 節 |
| 情緒反應（挫折、成就、焦慮） | 需受試者自述或生理量測，不可由行為資料直接標籤 |

---

## 6. 意圖判定：本 Power 最重要的邊界

遊戲可用性與一般軟體可用性的根本差異：**一般軟體裡任何困難都是缺陷；遊戲裡困難可能就是產品。**

因此每一條發現在寫入報告前都必須先過這一關：

```
觀察到玩家在 X 處失敗／停滯
  ↓
這是「有意的困難」還是「無意的困難」？
  ↓
├─ 有意（設計者確認過的挑戰）→ 不是可用性缺陷。
│    可評估的是「挫折是否來自理解不足而非技巧不足」
└─ 無意（玩家想做的事被介面／回饋／資訊阻擋）→ 可用性缺陷
```

**本 Power 無法自行完成這個判定。** 判定需要設計意圖，而設計意圖只存在於設計者腦中或設計文件裡。正確做法：

1. 若專案有設計文件明確標示該處為挑戰點 → 依文件判定，標 `artifact_inspection`
2. 若無 → **把問題列為待釐清項並問設計者**，不要猜
3. 在報告中把「意圖未確認」的發現與「已確認為缺陷」的發現分開列

**把有意的挑戰誤報為缺陷，是本 Power 最容易犯且最傷害可信度的錯誤。** 建議修掉一個刻意設計的難關，會讓整份報告的其他發現一併被打折。

---

## 7. 禁止的推論型態

以下推論在本 Power 的輸出中不允許，即使結論可能剛好正確：

| 禁止的推論 | 為什麼不成立 | 該怎麼寫 |
|-----------|-------------|---------|
| 程式碼裡沒有 X 功能 → 玩家因此受挫 | 缺功能是事實，受挫是未驗證的因果 | 「缺少 X。若目標客群包含 Y，此缺口的影響需驗證」 |
| 某關卡重試次數高 → 該關卡設計有問題 | 重試高也可能是刻意的高難度關卡，或玩家在刷素材 | 見 `friction-analysis.md` 訊號歧義表 |
| 流失發生在第 3 關 → 第 3 關是流失原因 | 流失位置不等於流失原因，前面累積的挫折可能在此臨界 | 「流失集中於第 3 關。需檢視前序關卡的累積訊號以區分」 |
| 受試者說「有點難找」→ 資訊架構有缺陷 | 單一受試者的措辭不構成結論 | 「1/5 受試者提及難以尋找。需增加樣本或搭配行為資料」 |
| 我們的團隊覺得很直覺 → 對玩家也直覺 | 開發者不是使用者，已知專業盲點 | 不可作為任何依據 |
| 競品這樣做 → 這是最佳做法 | 競品可能也沒測過，或其客群不同 | 「競品採此設計。可作為假設來源，非依據」 |
| 這個做法違反 Nielsen 第 N 條 → 必須改 | 通用啟發式在遊戲情境有例外，見 `ui-heuristics.md` 第 2 節 | 先判定該條在此情境是否適用 |
| 靜態檢查工具沒報錯 → 無障礙合規 | 自動化工具覆蓋率有限，遊戲內渲染文字多數工具讀不到 | 「自動檢查未發現 X 類問題。Y 類問題需人工與輔具驗證」 |

---

## 8. 會過期的斷言清單

**以下每一條都有查核日期。逾 12 個月未重新查核者，應主動降級為 `UNVERIFIED` 並提醒使用者重查。** 這張表是本 Power 的維護清單。

### 8.1 法規與強制標準

| 斷言 | 信心 | 查核日期 | 一手來源 | 過期風險 |
|------|------|---------|---------|---------|
| 美國 CVAA 對電子遊戲內「進階通訊服務」（ACS，即文字／語音／視訊聊天）的無障礙義務已生效；FCC 給遊戲的類別豁免於 2018-12-31 到期，自 2019-01-01 起適用 | `HIGH` | 2026-08-02 | [FCC: Accessibility of Communications in Video Games](https://www.fcc.gov/sites/default/files/Accessibility-of-Communications-in-Video-Games.pdf) | 低。已生效多年，但 FCC 規則細節可能修訂 |
| CVAA 的義務範圍是**通訊功能及操作該功能所需的介面**，不是整個遊戲的無障礙 | `HIGH` | 2026-08-02 | 同上 | 低。這是最常被誤解的一點 |
| 歐盟 European Accessibility Act（Directive (EU) 2019/882）自 **2025-06-28** 起適用 | `HIGH` | 2026-08-02 | [Directive (EU) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj) | 低（日期已成事實） |
| EAA 的產品／服務清單**未明列電子遊戲**；遊戲是否落入範圍取決於其是否構成清單中的服務（例如電子商務、消費者終端設備） | `MEDIUM` | 2026-08-02 | 條文附錄 + 法律事務所分析（[Taylor Wessing](https://www.taylorwessing.com/fr/insights-and-events/insights/2025/03/accessibility-in-the-gaming-industry)） | **高**。各成員國轉換與執法實務仍在演變。遊戲內商店／訂閱是否算 e-commerce 尚無穩定判例 |
| 遊戲內購／遊戲內商店可能使 EAA 的電子商務要求適用 | `UNVERIFIED` | 2026-08-02 | 無一手判例 | **高**。這是必須由 EU 執業律師確認的項目，本 Power 不下結論 |
| WCAG 2.2 於 **2023-10-05** 成為 W3C Recommendation；相對 2.1 新增 9 條成功準則並將 4.1.1 Parsing 標為過時；2024-12 有更新版本 | `HIGH` | 2026-08-02 | [W3C TR/WCAG](https://www.w3.org/TR/WCAG22/)、[publication history](https://www.w3.org/standards/history/WCAG22) | 低 |
| WCAG 2.2 已通過 ISO/IEC 40500:2025，W3C 於 2025-10-21 公告 | `HIGH` | 2026-08-02 | [W3C WAI 公告](https://www.w3.org/WAI/news/2025-10-21/wcag22-iso/) | 低 |
| WCAG 是為 **web content** 寫的；套用到非 web 遊戲時多條準則需重新解讀而非直接引用 | `HIGH` | 2026-08-02 | WCAG 規範自身的適用範圍聲明 | 低。但業界誤用普遍 |

### 8.2 產業指引（非強制）

| 斷言 | 信心 | 查核日期 | 一手來源 | 過期風險 |
|------|------|---------|---------|---------|
| Game Accessibility Guidelines 將建議分為 Basic／Intermediate／Advanced 三級 | `HIGH` | 2026-08-02 | [gameaccessibilityguidelines.com](https://gameaccessibilityguidelines.com/full-list/) | 中。條目會增修，且該站無版本號與變更記錄，須逐次重讀 |
| Game Accessibility Guidelines **不是**標準也不是法規，無認證機制 | `HIGH` | 2026-08-02 | 同上（該站自身定位） | 低 |
| Xbox Accessibility Guidelines（XAGs）由 Microsoft 明確聲明**不作為合規或法律要求的檢查清單** | `HIGH` | 2026-08-02 | [Microsoft Game Dev: XAGs](https://learn.microsoft.com/en-us/gaming/accessibility/guidelines) | 中。文件會改版 |
| ESA 的 Accessible Games Initiative 於 2025-03（GDC 2025）發布，起始為 **24 個** 標籤，分聽覺／玩法／輸入／視覺類別 | `HIGH` | 2026-08-02 | [ESA 公告](https://www.theesa.com/entertainment-software-association-introduces-the-accessible-games-initiative-to-provide-players-with-information-about-accessibility-features-in-video-games/) | **中高**。標籤數量與定義會擴充 |
| AGI 標籤已於 2025-07-09 起在 Xbox 數位商店上線 | `HIGH` | 2026-08-02 | [Xbox Wire](https://news.xbox.com/en-us/2025/07/09/accessible-games-initiative-tags-xbox-interview/) | 中。其他平台的採用進度需個別查證 |
| AGI 標籤是**自我聲明**（self-declared），非第三方認證 | `MEDIUM` | 2026-08-02 | ESA 公告的機制描述 | 中。若未來引入稽核機制則須改寫 |

### 8.3 研究方法與量測工具

| 斷言 | 信心 | 查核日期 | 一手來源 | 備註 |
|------|------|---------|---------|------|
| 問題發現率公式 `1-(1-p)^n`；Nielsen & Landauer (1993) 所依據資料的平均 p ≈ 0.31，代入 n=5 得約 85% | `HIGH` | 2026-08-02 | [NN/g](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)、[MeasuringU 推導](https://measuringu.com/qualitative_sidebar/) | 數學為 `HIGH`；**「遊戲也適用 p≈0.31」為 `UNVERIFIED`**，見 `playtest-protocol.md` |
| 「5 人足夠」在 p 較低或介面較複雜時明顯不足；Spool & Schroeder (2001) 以 49 位受試者在 4 個網站的資料提出反例 | `HIGH` | 2026-08-02 | [Spool & Schroeder, CHI 2001 EA](https://www.researchgate.net/publication/200553186_Testing_web_sites_five_users_is_nowhere_near_enough) | 低 |
| 教學的效益取決於遊戲複雜度：Andersen 等人 (CHI 2012) 以 45,000+ 玩家的多變量實驗發現，最複雜的遊戲中教學使遊玩時間增加達 29%，但在兩款較簡單的遊戲中未顯著提升參與度 | `HIGH` | 2026-08-02 | [Andersen et al., CHI 2012](https://dl.acm.org/doi/10.1145/2207676.2207687)（[PDF](https://grail.cs.washington.edu/projects/game-abtesting/chi2012/chi2012.pdf)） | 低。此結論常被誤引為「教學沒用」，實際結論是**取決於複雜度** |
| Player Experience Inventory（PXI）與 11 題的 miniPXI 為已發表並經獨立驗證的 PX 量表 | `HIGH` | 2026-08-02 | [PXI 獨立驗證 CHI 2024](https://dl.acm.org/doi/10.1145/3613904.3642270)、[miniPXI](https://www.researchgate.net/publication/364959390) | 低 |
| miniPXI 的 test-retest 信度**因構念而異，部分構念不穩定** | `HIGH` | 2026-08-02 | [ACM 2024 test-retest 研究](https://dl.acm.org/doi/10.1145/3677058) | 低。使用 miniPXI 做前後比較時必須知道這點 |

### 8.4 明確標記為業界流傳、不可引用的數字

以下數字在業界廣泛流傳，但本 Power **找不到可查證的一手來源**，或其原始出處與被引用的用法不符。**一律標 `UNVERIFIED`，不得作為設計依據或驗收判準。**

| 流傳說法 | 問題 | 正確做法 |
|---------|------|---------|
| 「玩家在前 30／60 秒決定是否繼續玩」 | 找不到一手研究。數字依類型、平台、取得管道差異極大 | 用自己產品的遙測算出實際的早期流失分佈 |
| 「D1 留存 X% 才算健康」 | 基準依類型／平台／地區／買量來源劇烈變動，公開報告多為付費且互相矛盾 | 與自己產品的歷史版本比較，不與外部基準比較 |
| 「選項不要超過 7±2 個」 | Miller (1956) 談的是短期記憶的 chunk 回憶容量，**不是選單項目數的設計法則**。這是經典的誤引 | 依實際掃視與選擇任務測試，不套用此數字 |
| 「字級至少 X px 才可讀」 | 遊戲界沒有統一硬性數字。可讀性取決於觀看距離、螢幕尺寸、對比、動態背景 | 用目標裝置與觀看距離實測，見 `accessibility-review.md` |
| 「教學越短越好」 | 與 Andersen 等人的實驗結論不符（取決於複雜度） | 依遊戲複雜度決定，並實測學習成效 |
| 「玩家不會看說明文字」 | 過度一般化。是否閱讀取決於時機、長度、與當下目標的相關性 | 實測該段文字在該時機的閱讀與行為改變 |

---

## 9. 查證 SOP

需要一個數字或規則時，依序執行，並在任一步取得結果後停止並記錄：

1. **先問這個數字是不是必要的。** 很多時候「需要實測」比一個借來的數字有用。
2. **確認是強制要求還是建議。** 法規／平台認證是強制，產業指引是建議。混在一起講會誤導決策。
3. **找一手來源。** 法規找官方法律資料庫；標準找標準組織；平台要求找該平台的官方開發者文件；研究結論找原始論文而非二手報導。
4. **記錄五要素**：數值 ／ 信心等級 ／ 來源 URL ／ 條號或章節 ／ 查核日期。缺任一項即不得標 `HIGH`。
5. **找不到就明說找不到。** 輸出格式：「此項標 `UNVERIFIED`。業界常引用 X，但未能在一手來源確認。建議查證途徑：〈具體對象與方式〉。」
6. **平台不公開的要求走書面問詢。** 見 `platform-requirements.md` 第 4 節。

---

## 10. 輸出時的標註格式

每條斷言至少要能看出信心等級與證據等級。最小格式：

```
字幕預設關閉。（evidence: artifact_inspection，讀自 settings 預設值）
建議預設開啟：Game Accessibility Guidelines 的 Basic 級建議字幕預設啟用（confidence: HIGH，
查核 2026-08-02，https://gameaccessibilityguidelines.com/full-list/）。
是否採用需確認目標市場是否有強制要求（confidence: UNVERIFIED）。
```

結構化輸出用 `templates/reports/usability-findings-report.json` 的 schema，其中 `evidence_level`、`confidence`、`source_ref`、`checked_date` 為必填。

---

## 11. 這份指引做不到什麼

- **不是法律意見。** CVAA、EAA、各地無障礙法規的適用性與違反後果必須由目標市場的執業律師判斷。本指引的作用是讓你在找律師前把技術事實與待確認爭點整理清楚。
- **不能替你查證。** 本指引提供 SOP 與已查核清單，但清單會過期。第 8 節的查核日期是給人看的，也是給下一次維護用的。
- **不能保證清單完整。** 第 8.4 節列出的是本 Power 已知的流傳數字，不代表沒列到的數字就可信。遇到任何沒有出處的數字，預設 `UNVERIFIED`。
- **不評估統計方法的正確性。** 涉及效果量、檢定力、多重比較校正等統計問題時，本 Power 可指出需要注意，但實際分析應由具統計背景者執行或審核。
