---
inclusion: auto
---

# 可用性遙測埋點設計

<!-- File Purpose / 本檔案用途: Usability telemetry instrumentation design / 可用性遙測的埋點設計，含埋點缺口盤點、共同必帶欄位與四組最小事件集 -->

> **English Summary**: The prerequisite for friction analysis: without instrumentation there is no analysis, only guessing. Covers how to inventory instrumentation gaps by working backwards from the questions to be answered, how usability telemetry differs from business telemetry (chiefly in recording failure and abandonment), the common fields every event must carry, four minimum event sets, 15 common instrumentation errors, sampling policy, and pre-launch validation. Engine- and vendor-agnostic; no SDK specifics.

本指引處理**「要能分析摩擦，得先埋得到」**：可用性分析所需的事件設計、schema 慣例、常見埋點錯誤，以及埋點缺口的盤點方法。

先讀 `usability-general.md`。本指引是 `friction-analysis.md` 的前置條件——**沒有埋點就沒有摩擦分析**，只有猜測。

> 內容查核日期：**2026-08-02**

---

## 1. 為什麼這份指引排在分析之前

團隊來問「玩家為什麼在第 3 關流失」時，最常見的真實情況是：**資料不足以回答這個問題**。這時正確的產出不是硬給一個解釋，而是：

1. 指出現有埋點能回答什麼、不能回答什麼
2. 設計補上缺口所需的事件
3. 明確說「下一版有資料後再分析」

**「沒有資料」與「沒有問題」不同。** 這是 `friction-analysis.md` 第 3.1 節的第三條通則，也是本指引存在的理由。

### 1.1 埋點缺口盤點是高價值的低成本產出

只有程式碼、沒有遙測時，本 Power 能給的最有用東西就是埋點缺口清單。做法：

| 步 | 動作 |
|----|------|
| 1 | 列出使用者想回答的問題（越具體越好） |
| 2 | 對每個問題，列出回答它所需的最小事件集 |
| 3 | 檢查程式碼中實際發送了哪些事件 |
| 4 | 差集即為缺口 |
| 5 | 依「回答哪個問題」排序缺口的優先度 |

**不要從「該埋什麼」開始，要從「要回答什麼」開始。** 從前者開始會產出一份誰也不會實作的百項事件清單。

---

## 2. 可用性遙測與商業遙測的差別

團隊通常已經有商業遙測（安裝、付費、留存、DAU）。**這些資料幾乎無法用於可用性分析。**

| | 商業遙測 | 可用性遙測 |
|---|---------|-----------|
| 關心 | 有多少人做了某事 | **為什麼做不到** |
| 粒度 | 日／週彙總，玩家層級 | **單次嘗試層級**，含時序 |
| 失敗事件 | 通常不記錄 | **核心資料** |
| 放棄行為 | 只看最終流失 | **記錄放棄前的最後動作** |
| 重試 | 不區分 | **必須有 attempt 序號** |
| 時間 | 記錄日期 | **記錄步驟間的耗時** |
| 情境 | 通常無 | 裝置、輸入方式、語言、版本、設定 |

**最關鍵的差別是失敗與放棄。** 商業遙測記錄「完成了什麼」；可用性遙測必須記錄「沒完成什麼、在哪一步、試了幾次、放棄前在做什麼」。

**只記成功不記失敗的埋點，對可用性分析幾乎沒有價值。** 這是實務中最普遍的缺陷。

---

## 3. Schema 慣例

### 3.1 命名

| 項目 | 慣例 | 範例 |
|------|------|------|
| 事件名 | `snake_case`，`名詞_動詞過去式` 或 `領域_動作` | `level_attempt_started`、`ftue_step_completed` |
| 欄位名 | `snake_case` | `attempt_index`、`failure_reason` |
| 受控詞彙值 | `snake_case` 英文，**不可本地化** | `failure_reason: "fell_off_map"` |
| 時間欄位 | 一律 UTC，ISO 8601，並標明來源 | `client_ts`、`server_ts` |
| 布林欄位 | `is_` 或 `has_` 前綴 | `is_first_time`、`has_skipped` |

**事件名與欄位名一律英文**，即使產品是中文的。理由見 `language-zh-tw.md` 第 3 節：這些是機器讀取的識別字，本地化會使查詢與跨版本比對失效。

### 3.2 每個事件都必須帶的共同欄位

缺任何一項都會在分析時造成無法控制的混淆變因（對照 `friction-analysis.md` 第 4 節）。

| 欄位 | 為什麼必要 | 缺了會怎樣 |
|------|-----------|-----------|
| `event_name` | — | — |
| `event_schema_version` | 事件定義會改 | 改過之後前後資料不可比，且無法察覺 |
| `session_id` | 串起同一次遊玩 | 無法算步驟間耗時，無法還原序列 |
| `player_id`（或匿名 ID） | 串起同一玩家的多次 session | 無法區分「一人試十次」與「十人各試一次」 |
| `client_ts` + `server_ts` | 時序與時鐘偏移校正 | 只用本機時間會被裝置時鐘錯誤污染 |
| `build_version` | 版本切分 | 版本混算，變更效果被稀釋 |
| `platform` / `device_tier` | 效能與平台切分 | 低階裝置的掉幀被算成難度問題 |
| `input_method` | 輸入方式切分 | 觸控誤觸率被平均掉 |
| `locale` | 語言切分 | 某語言的版面破圖問題看不見 |
| `is_internal` | 排除內部測試 | 開發者資料混入 |
| `player_cohort` | 新手／回流／連續／前作玩家 | 技能分佈污染所有結論 |

**`event_schema_version` 是最常被漏掉、後果最隱蔽的一項。** 沒有它，事件定義改過之後，前後資料看起來仍可比較，但實際已不可比，而且沒人會發現。

### 3.3 情境欄位（依事件類型加）

| 欄位 | 適用 |
|------|------|
| `attempt_index` | 任何可重試的內容。**沒有這個欄位就無法做卡關分析** |
| `elapsed_ms_since_step_start` | 需要耗時分析的步驟 |
| `fps_p50` / `fps_p05` | 需排除技術性摩擦時 |
| `network_rtt_ms` | 連線相關操作 |
| `accessibility_settings` | 已啟用的無障礙設定快照 |
| `difficulty_setting` | 有難度選項時 |
| `is_first_time` | 區分首次與重複，見 `friction-analysis.md` 第 7.1 節 |

---

## 4. 最小事件集

依要回答的問題分組。**不要一次全埋**，依第 1.1 節的優先度排序。

### 4.1 FTUE（對應 `onboarding-evaluation.md` 的六段模型）

| 事件 | 關鍵欄位 | 回答什麼 |
|------|---------|---------|
| `app_launch_first` | — | 段 1 起點 |
| `blocking_step_shown` / `blocking_step_completed` | `step_id`、`step_type`（login／tos／download／setting／cutscene） | 段 1 有多少阻擋、各花多久 |
| `ftue_step_shown` | `step_id` | 逐步漏斗分母 |
| `ftue_step_completed` | `step_id`、`elapsed_ms_since_step_start`、`retry_count` | 逐步漏斗分子 |
| `ftue_step_skipped` | `step_id`、`skip_method` | 誰跳過、怎麼跳過 |
| `first_meaningful_action` | `action_id`、`elapsed_ms_since_step_start` | 段 2 終點 |
| `first_objective_completed` | `objective_id` | 段 3 終點 |
| `first_failure` | **`failure_reason`**、`context` | 段 4。**`failure_reason` 是整組裡最有價值的欄位** |
| `ftue_completed` | 總耗時、跳過的步驟清單 | 段 5 起點 |
| `app_launch_returning` | `hours_since_last_session`、`resume_point` | 段 6 |
| `session_end` | **`last_step_id`**、`end_reason`（quit／crash／background） | 中斷位置。`end_reason` 必須區分主動退出與崩潰 |

### 4.2 卡關與摩擦（對應 `friction-analysis.md`）

| 事件 | 關鍵欄位 | 回答什麼 |
|------|---------|---------|
| `content_attempt_started` | `content_id`、**`attempt_index`**、`is_first_time` | 重試分析的基礎 |
| `content_attempt_completed` | `content_id`、`attempt_index`、`duration_ms`、`performance_metrics` | 通過率與耗時 |
| `content_attempt_failed` | `content_id`、`attempt_index`、**`failure_reason`**、`progress_pct` | **失敗原因分佈是摩擦分析的核心資料** |
| `content_attempt_abandoned` | `content_id`、`attempt_index`、`progress_pct`、**`last_action`** | 區分「失敗」與「放棄」。放棄前的最後動作是關鍵線索 |
| `objective_viewed` | `objective_id`、`view_method`（auto／manual） | 玩家有沒有去查目標 |
| `hint_shown` / `hint_dismissed` | `hint_id`、`display_ms` | 提示是否被讀完 |
| `retry_interval_ms` | （可由 attempt 時間戳推算） | 區分卡關（間隔遞增）與刷素材（間隔穩定） |

### 4.3 介面與導覽（對應 `ui-heuristics.md`）

| 事件 | 關鍵欄位 | 回答什麼 |
|------|---------|---------|
| `screen_opened` / `screen_closed` | `screen_id`、`dwell_ms`、`entry_path` | 反覆開關、停留過長 |
| `ui_element_activated` | `element_id`、`screen_id` | 功能實際使用率 |
| `ui_element_impression` | `element_id` | **搭配上一項可區分「不知道有」與「知道但不用」** |
| `misclick_corrected` | `element_id`、`corrected_within_ms` | 誤觸偵測（誤觸後立即反向操作） |
| `navigation_backtrack` | `from_screen`、`to_screen`、`depth` | 找不到目標的訊號 |
| `search_performed` | `screen_id`、`has_results` | 找不到東西的直接訊號 |

`ui_element_impression` 與 `ui_element_activated` 這一組，是回答「老玩家為什麼不用新功能」的唯一方法。只有後者的話，無法區分「沒看到」與「看到但不需要」。

### 4.4 設定與無障礙（對應 `accessibility-review.md`）

| 事件 | 關鍵欄位 | 回答什麼 |
|------|---------|---------|
| `setting_changed` | `setting_id`、`from_value`、`to_value`、**`trigger_context`** | 預設值是否合適。`trigger_context` 區分「首次啟動時設定」與「遇到問題後設定」 |
| `accessibility_feature_enabled` | `feature_id`、`session_count_at_enable` | 無障礙功能的實際使用率；**啟用時已玩幾次 session 可揭露「設定藏太深」** |
| `settings_screen_reached` | `entry_point`、`elapsed_since_launch_ms` | 設定是否在需要時可及（對應 5.7 節的第一項） |

**`accessibility_feature_enabled` 的 `session_count_at_enable`**：若字幕使用者平均在第 4 次 session 才開啟字幕，代表功能存在但難以發現——這是可靜態檢查漏掉、只有遙測能揭露的問題。

---

## 5. 常見埋點錯誤

| 錯誤 | 後果 | 修正 |
|------|------|------|
| **只記成功不記失敗** | 可用性分析無資料可用 | 每個可失敗的操作都要有 `_failed` 事件與 `failure_reason` |
| **`failure_reason` 用自由文字** | 無法彙總 | 用受控詞彙；需要細節時另開 `failure_detail` 欄 |
| **沒有 `attempt_index`** | 無法區分一人十次與十人一次 | 加上，這是卡關分析的必要條件 |
| **沒有 `session_id`** | 無法算步驟間耗時、無法還原序列 | 加上 |
| **沒有 `event_schema_version`** | 事件定義改過後前後資料不可比且無人察覺 | 加上，並在 schema 變更時遞增 |
| **只用本機時間戳** | 裝置時鐘錯誤污染時序 | 同時記 `client_ts` 與 `server_ts` |
| **沒有 `build_version`** | 版本混算 | 加上 |
| **沒有 impression 事件** | 無法區分「沒看到」與「不想用」 | 對關鍵功能同時埋曝光與使用 |
| **不記放棄前的最後動作** | 放棄原因完全無線索 | `content_attempt_abandoned.last_action` |
| **`end_reason` 不區分崩潰與主動退出** | 技術問題被算成可用性問題 | 區分 quit／crash／background |
| **事件名本地化** | 查詢與跨版本比對失效 | 一律英文 `snake_case` |
| **未標記內部測試流量** | 開發者資料混入 | `is_internal` |
| **一次埋兩百個事件** | 沒人實作，或實作了但沒人用 | 依第 1.1 節從「要回答什麼」倒推 |
| **埋了但沒驗證有送出** | 分析時才發現資料是空的 | 上線前逐事件驗證，見第 7 節 |
| **在 `Update` 每幀送事件** | 事件量爆炸、效能受損 | 只在狀態轉換時送 |

---

## 6. 事件量與抽樣

事件量會直接變成成本與效能負擔。

| 策略 | 適用 | 注意 |
|------|------|------|
| **全量記錄** | FTUE、低頻關鍵事件、失敗事件 | FTUE 只發生一次，量小價值高，**應全量** |
| **抽樣** | 高頻事件（移動、每次攻擊） | 抽樣需記錄抽樣率，否則無法還原絕對數字 |
| **客戶端彙總** | 每秒級的數值（fps） | 送統計量（p50／p05）而非原始序列 |
| **僅在異常時記錄** | 效能事件 | 需定義異常門檻，且門檻本身要記錄 |

**FTUE 事件不要抽樣。** 它是每個玩家只發生一次的低頻高價值資料，抽樣會直接毀掉早期漏斗分析的可用性。

---

## 7. 上線前驗證

**埋了不等於送得出去。** 分析時才發現資料是空的，是實務中極常見且極浪費的失敗。

| 檢查 | 方法 |
|------|------|
| 每個事件實際送出 | 走一遍流程，逐事件在後台確認收到 |
| 必填欄位都有值 | 檢查 null 率 |
| 受控詞彙沒有意外值 | 列出各欄位的實際 distinct 值 |
| 漏斗的分母大於分子 | `ftue_step_shown` 數 ≥ `ftue_step_completed` 數 |
| 時序合理 | 同 session 內事件時間戳單調遞增 |
| 各平台／各語言都送得出 | 逐平台驗證，不要只測開發機 |
| `is_internal` 生效 | 確認內部帳號被標記 |

---

## 8. 個資與同意

遙測涉及個人資料處理。**本指引不是法律意見**，但以下是技術上應預設採取的做法：

| 原則 | 做法 |
|------|------|
| **資料最小化** | 只收回答既定問題所需的欄位。不要「先收著以後可能有用」 |
| **匿名／假名 ID** | 用不可回溯到自然人的 ID，不要用電子郵件或裝置唯一識別碼 |
| **不要把自由文字當事件欄位** | 玩家輸入的暱稱、聊天內容不應進入遙測 |
| **保存期限** | 明確定義並實作自動刪除 |
| **同意與退出** | 依目標市場要求提供，並確保退出後真的不送 |
| **兒少資料** | 若可能有未成年玩家，適用更嚴格的要求 |

playtest 錄影與受試者資料的處理另見 `research-ethics-consent.md`。實際合規義務須由目標市場的執業律師確認。

---

## 9. 這份指引做不到什麼

- **不提供任何具體的遙測平台或 SDK 實作。** 本指引是引擎與平台無關的 schema 設計原則。實作細節依所用服務而異。
- **不能讓遙測回答「為什麼」。** 埋得再完整，`instrumented` 證據仍只能說發生了什麼，見 `friction-analysis.md` 第 3 節。
- **不能替代真人測試。** 遙測告訴你哪裡有問題的訊號，不告訴你玩家在想什麼。
- **不做統計方法的正確性保證。** 抽樣設計、檢定力、多重比較應由具統計背景者審核。
- **不是法律意見。** 第 8 節是技術預設做法，不是合規判定。
- **不含事件量成本估算。** 成本依平台計價方式而異。
