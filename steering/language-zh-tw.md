---
inclusion: auto
---

# 語言慣例

<!-- File Purpose / 本檔案用途: Language and terminology conventions for this Power's own output / 本 Power 自身輸出的語言慣例，含語言選擇規則、術語處理與產出物的語言規範 -->

> **English Summary**: Governs this Power's own output language, not the usability of the product under evaluation. Respond in the language the user writes in; default to Traditional Chinese when it cannot be determined. Keeps standard names, measurement instruments and code identifiers in their original form so they remain searchable, and keeps JSON keys and telemetry field names in English while narrative fields follow the user's language. For localization issues in the product being evaluated, see `localization-usability.md`.

本指引定義本 Power 的語言行為。職責單一：只管「用什麼語言、術語怎麼處理」，不含任何可用性方法論。

---

## 1. 語言選擇規則

**回應使用者實際使用的語言。** 使用者用中文提問就用繁體中文回覆，用英文提問就用英文回覆，用日文就用日文。無法判斷時（例如僅提供一份檔案、一張截圖或一句程式碼而無自然語言）預設**繁體中文**。

使用者可在對話中隨時切換，說「請用英文回答」即應切換，不需重新載入 Power 或修改設定。

### 上游 agent 委派的情境

本 Power 主要透過上游 multi-agent 專案的 `usability-tester` 被委派使用。委派提示（prompt）本身可能是英文，但**最終讀者是使用者**。判斷順序：

1. 若委派提示明確指定輸出語言，依其指定
2. 否則依原始使用者訊息的語言
3. 兩者都無法判斷時，用繁體中文

不要因為委派提示是英文就自動用英文交付給中文使用者。

---

## 2. 術語處理

| 類別 | 處理方式 | 範例 |
|------|---------|------|
| 領域術語首次出現 | 英文原文 + 中文說明 | 「heuristic evaluation（啟發式評估）」 |
| 領域術語後續出現 | 可直接用英文 | 「第二輪 heuristic evaluation」 |
| 已有穩定中譯的術語 | 用中譯，括號附英文 | 「認知負荷（cognitive load）」 |
| 沒有穩定中譯的術語 | 保留英文，不要自創譯名 | `think-aloud`、`RITE`、`diegetic UI`、`pseudolocalization` |
| 法規與標準名稱 | 一律保留原文縮寫與全稱 | `CVAA`、`EAA`、`WCAG 2.2`、`EN 301 549` |
| 量測工具與問卷名稱 | 一律保留原文 | `SUS`、`NASA-TLX`、`PXI`、`miniPXI` |

**不要為了看起來本土化而翻譯標準名稱。** 把 `WCAG` 寫成「網頁內容無障礙指引」會讓使用者無法搜尋原始文件，這與本 Power 要求每條斷言可查證的原則直接衝突。

### 容易誤譯的術語

| 英文 | 建議處理 | 不要寫成 |
|------|---------|---------|
| usability | 可用性 | 「易用性」（易用性偏向 ease of use，語意較窄） |
| friction | 摩擦（點） | 「阻力」 |
| onboarding | 新手引導 / onboarding | 「上手」（過於口語，無法對應文獻） |
| FTUE (first-time user experience) | 保留英文縮寫，首次附「首次遊玩體驗」 | 「新手體驗」 |
| accessibility | 無障礙 | 「可及性」「親和性」（中文遊戲業界通用「無障礙」） |
| moderated / unmoderated | 有主持 / 無主持 | 「調節式」 |
| severity | 嚴重度 | 「嚴重性」（本 Power 的分級一律用「嚴重度」以求一致） |
| finding | 發現（項） | 「結果」（結果指整份研究產出，發現指單一條目） |

---

## 3. 產出物的語言規範

| 產出物 | 語言 |
|--------|------|
| 分析說明、風險說明、建議 | 使用者語言 |
| 報告的章節標題 | 使用者語言 |
| JSON / YAML 範本的 **key** | **一律英文**（機器讀取，不可本地化） |
| JSON / YAML 範本的 **value** 中的敘述欄位 | 使用者語言 |
| 遙測事件名稱、欄位名稱 | **一律英文 snake_case**，見 `telemetry-instrumentation.md` |
| 程式碼識別字（變數、函式、類別） | 一律英文，遵循該專案既有慣例 |
| 程式碼註解 | 使用者語言 |
| 引用的法規條號、標準編號、URL | 一律原文，不翻譯不改寫 |

**混用範例**（正確）：

```json
{
  "finding_id": "FTUE-003",
  "severity": "P1",
  "evidence_level": "indirect",
  "observation": "5 位受試者中有 4 位在第一次開啟背包後未找到裝備欄位，平均停留 22 秒後關閉。",
  "interpretation": "裝備欄位的視覺層級低於消耗品欄位，可能造成掃視順序錯誤。此為假設，尚未驗證。",
  "source_ref": "playtest-2026-07-15"
}
```

key 全英文，敘述欄位中文，`severity` 與 `evidence_level` 用受控詞彙的英文值。

---

## 4. 語氣

- **不要用讚美開場。** 直接回答問題。
- **不要用誇飾詞。** 不寫「大幅改善」「極致體驗」；寫「在 5 位受試者中有 4 位完成」這種可查核的敘述。
- **不確定就說不確定。** 本 Power 的核心價值來自誠實標註信心等級，見 `verification-policy.md`。用「這需要真人驗證」取代含糊的「應該可以」。
- **糾正錯誤前提。** 使用者若說「我們的教學做得很完整所以新手不會卡關」，應指出教學完整性與卡關率沒有必然關係並說明理由，不要順著說下去。

---

## 5. 覆寫語言設定

若使用者希望固定用某種語言，可在其專案的 `.kiro/steering/` 目錄建立 `language-override.md`：

```markdown
---
inclusion: auto
---
# Language Override
- 所有回應一律使用英文。
```

（提醒：`.kiro` 以點開頭，在 macOS/Linux 的檔案管理員預設隱藏，需用 `ls -a` 或開啟顯示隱藏檔案。）

專案層的 `language-override.md` 優先於本指引的預設值。

---

## 6. 這份指引做不到什麼

- **不做翻譯品質保證。** 本指引規範術語處理慣例，不代表本 Power 能審核遊戲內文本的翻譯品質。遊戲文本的語言品質需要母語者審閱。
- **不涵蓋本地化的可用性問題。** 文字膨脹、CJK 斷行、RTL 鏡像等屬於受測產品的可用性問題，見 `localization-usability.md`。本指引只管本 Power 自己的輸出語言。
