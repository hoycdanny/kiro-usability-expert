---
inclusion: auto
---

# 平台的可用性相關要求

<!-- File Purpose / 本檔案用途: Platform requirements that bear on usability / 平台方對可用性的硬性要求，含三類要求的區分、可公開查證來源與 NDA 保密文件的處理方式 -->

> **English Summary**: Platform requirements differ from other usability items on two counts: they are mandatory (fail and you cannot ship), and their authoritative sources are largely not public. Console technical certification documents are NDA-protected, and this Power does not hold, cite or speculate about their contents — it identifies which document to read and how to raise a written enquiry. Covers the publicly verifiable sources (Apple, Android, store policies, W3C), the usability-adjacent areas that typically fall under certification, and the commonly missed checks.

本指引處理**平台方（主機廠、行動商店、瀏覽器、PC 平台）對可用性有硬性要求的部分**：哪些要求存在、哪些可公開查證、哪些屬保密文件，以及取得權威答案的正確途徑。

先讀 `usability-general.md`。

> ⚠️ **本指引最重要的一句話：主機平台的認證要求（各家名稱不同，常見的統稱是 TRC／TCR／Lotcheck 類文件）屬於 NDA 保密文件。本 Power 不持有、不引用、不推測其內容。**
>
> 內容查核日期：**2026-08-02**

---

## 1. 為什麼要獨立一份指引

平台要求與其他可用性項目有兩點根本差異：

| 差異 | 影響 |
|------|------|
| **它是硬性的** | 不符合就無法上架。這不是「值得改善」，是「不改不能出」 |
| **它的權威來源多數不公開** | 主機認證文件需開發者帳號與 NDA。**公開網路上流傳的版本不可信也不該引用** |

因此本指引的重點不是「列出所有要求」（做不到），而是**教你怎麼找到正確答案，以及在找到之前不要做什麼**。

### 1.1 三類要求，處理方式完全不同

| 類別 | 例子 | 可查證性 | 本 Power 能做什麼 |
|------|------|---------|-----------------|
| **公開的平台指引** | Apple Human Interface Guidelines、Android／Material 指引、W3C 標準 | 公開可讀 | ✅ 可引用並標查核日期 |
| **公開的商店審核政策** | App Store Review Guidelines、Google Play 政策 | 公開可讀 | ✅ 可引用 |
| **保密的認證要求** | 主機平台的技術認證要求文件 | 需 NDA | ❌ **只能指出「該去讀哪份文件」，不能講內容** |

---

## 2. 可公開查證的來源

以下為官方且公開的入口。**引用時必須實際讀過並標查核日期**，因為這些文件改版頻繁。

| 平台／領域 | 官方入口 | 性質 |
|-----------|---------|------|
| Apple 平台設計 | [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) | 設計指引（部分項目在審核中被實質要求） |
| Apple 審核 | [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) | 審核政策，強制 |
| Apple 無障礙 | [Accessibility on Apple platforms](https://developer.apple.com/accessibility/) | 指引 + API |
| Android 設計 | [Android developer guides](https://developer.android.com/design) | 設計指引 |
| Google Play 政策 | [Google Play developer policy centre](https://support.google.com/googleplay/android-developer/answer/9858738) | 審核政策，強制 |
| Android 無障礙 | [Android accessibility](https://developer.android.com/guide/topics/ui/accessibility) | 指引 + API |
| Web | [W3C WCAG](https://www.w3.org/TR/WCAG22/) | 標準；在部分法規中被引用而成為強制 |
| Xbox 無障礙指引 | [Xbox Accessibility Guidelines](https://learn.microsoft.com/en-us/gaming/accessibility/guidelines) | 指引，Microsoft 明確聲明非合規檢查清單 |
| 跨平台無障礙標籤 | [Accessible Games Initiative](https://www.theesa.com/) | 自我聲明的功能揭露制度 |
| 主機平台認證 | 各主機廠的開發者入口（需註冊與 NDA） | **保密，見第 3 節** |

> 各主機廠的開發者計畫入口需以官方管道申請。**本 Power 不列出具體的認證文件編號、章節或條文內容**，因為那些文件本 Power 未（也不應）持有。

### 2.1 常有具體數值的公開項目

以下是少數平台指引會給明確數字的地方，實務上很有用：

| 項目 | 哪裡查 | 注意 |
|------|--------|------|
| 最小觸控目標尺寸 | Apple HIG／Android 設計指引 | **兩家的建議值不同**，且以各自的單位表示（pt vs dp）。不要混用 |
| 安全區（safe area）／瀏海與圓角避讓 | 各平台的版面指引 | 行動與主機（overscan／title-safe area）都有，且概念不同 |
| 螢幕方向與尺寸支援 | 各平台的相容性要求 | 商店審核可能實質要求支援特定範圍 |
| 系統字級縮放的支援 | 各平台的無障礙 API 文件 | 遊戲常忽略系統字級設定 |
| 深色模式／對比模式 | 各平台的無障礙設定 | 主要影響 UI 密集的遊戲 |

**不要引用記憶中的數值。** 這些數字改版會變，必須當次查證並標日期。

---

## 3. 保密文件的正確處理方式

主機認證要求屬 NDA 範圍。本 Power 的正確行為：

### 3.1 該做的

| 做 | 範例輸出 |
|----|---------|
| **指出該領域存在硬性要求** | 「主機平台通常對控制器斷線、暫停行為、存檔中斷提示有技術認證要求。請查閱你們的開發者入口中對應章節。」 |
| **指出該去讀哪類文件** | 「這屬於該平台的技術認證要求文件範圍，需以開發者帳號取得。」 |
| **提供問詢的問法** | 見第 4 節 |
| **把它排進檢查流程** | 在報告中列為「平台認證項，待團隊以官方文件核對」 |
| **標明本 Power 的限制** | 「本 Power 不持有該文件內容。」 |

### 3.2 不該做的

| 不做 | 為什麼 |
|------|--------|
| 引用具體條號或要求內容 | 本 Power 沒有該文件；憑印象寫出的內容可能錯誤且無法查證 |
| 引用網路上流傳的版本 | 來源不明、版本不明、可能違反 NDA |
| 說「主機廠一定會因為 X 退件」 | `UNVERIFIED`。退件判定依平台、依版本、依審查者 |
| 說「這個不用管，我做過」 | 沒有書面依據的經驗不構成 `HIGH` |
| 把產業指引講成平台強制要求 | 混淆層級，見 `accessibility-review.md` 第 1 節 |

### 3.3 標準輸出格式

```
項目：控制器斷線時的行為
層級：平台認證（保密文件範圍）
本 Power 的立場：此領域通常存在硬性要求，但本 Power 不持有該平台的認證文件，
                 無法提供具體要求內容。confidence: UNVERIFIED
建議行動：由持有開發者帳號者查閱該平台技術認證要求文件的對應章節，
         並將結果回填本報告。若文件表述不明確，依第 4 節提出書面問詢。
```

---

## 4. 書面問詢

當平台文件表述不明確，或你的情況是文件未涵蓋的邊界案例時，**唯一能把信心等級提升到 `HIGH` 的途徑是取得平台方的書面回覆**。

### 4.1 為什麼必須是書面

| 不構成 `HIGH` | 為什麼 |
|--------------|--------|
| 業務窗口的口頭保證 | 無法追溯；人員會變動 |
| 開發者論壇上其他開發者的回答 | 非平台方立場 |
| 過去的送審經驗 | 版本與審查者會變 |
| 另一款遊戲這樣做過 | 其情況可能不同，或當時未被抓到 |
| AI 的推測 | 見第 3.2 節 |

**口頭確認、社群經驗、同業做法都不構成 `HIGH`。** 這與 `verification-policy.md` 第 1.1 節的升級途徑一致。

### 4.2 問詢的寫法

有效的技術問詢有四個要素：

| 要素 | 說明 |
|------|------|
| 1 **具體情境** | 不要問「暫停要怎麼做」，要問「在連線對戰中，玩家按下暫停鍵時，本作的處理是 X，是否符合要求」 |
| 2 **你的擬定做法** | 提出具體方案讓對方確認，而非請對方設計 |
| 3 **你讀過的文件位置** | 顯示已做功課，並讓對方知道你在問哪一段 |
| 4 **明確的問題** | 一次問一個可回答是／否或選項的問題 |

**保留書面回覆並記錄取得日期。** 平台要求會改版，舊回覆有時效性。

---

## 5. 跨平台常見的可用性相關項目

以下是**通常**會落入平台要求範圍的可用性項目。**這是「該去查什麼」的清單，不是要求內容本身。** 每一項的實際要求須依第 2 或第 3 節查證。

### 5.1 輸入與控制器

- 控制器斷線／重新連線時的行為
- 多控制器、控制器切換的處理
- 系統層按鈕（Home、系統選單）的行為
- 輸入裝置變更時 UI 按鍵圖示是否同步
- 系統層的按鍵配置設定是否被遵守

### 5.2 中斷與狀態

- 暫停行為（含連線情境的例外處理）
- 存檔中的中斷提示與資料保護
- 系統層中斷（來電、通知、切換至背景、休眠）的處理
- 帳號登出／切換使用者時的行為
- 網路斷線的處理與提示

### 5.3 顯示

- 安全區／title-safe area（主機的 overscan、行動的瀏海與圓角）
- 支援的解析度與長寬比
- 螢幕方向
- HDR、可變刷新率等顯示模式的處理
- 系統字級縮放與顯示設定的支援

### 5.4 無障礙

- 平台層無障礙功能的相容（螢幕閱讀器、放大、色彩濾鏡、輔助輸入裝置）
- 平台的無障礙標籤／metadata 揭露機制（見 `accessibility-review.md` 第 3 節）
- 部分平台對特定無障礙功能有揭露或實作要求（**須逐平台查證，`UNVERIFIED`**）

### 5.5 文字與內容

- 使用者產生內容（暱稱、聊天）的過濾與檢舉機制
- 各語言的文字顯示（見 `localization-usability.md`）
- 內容分級標示的顯示
- 法定聲明與警語的顯示（含光敏性警告，見 `accessibility-review.md` 第 5.6 節）

### 5.6 帳號與商務

- 登入流程與帳號連結
- 內購流程與價格顯示
- 恢復購買
- 退款與客服入口

**5.6 同時可能涉及法規**（例如歐盟的電子商務與消費者保護要求）。見 `accessibility-review.md` 第 2.2 節關於 EAA 的說明。

---

## 6. 檢查流程

| 步 | 動作 |
|----|------|
| 1 | 列出所有目標平台（**含各平台的世代與型號差異**） |
| 2 | 對每個平台，區分公開指引與保密認證兩類來源 |
| 3 | 公開來源：實際讀過並記錄條目、URL、查核日期 |
| 4 | 保密來源：**交由持有開發者帳號者核對**，本 Power 只列出待查項目 |
| 5 | 邊界案例：依第 4 節提出書面問詢並保留回覆 |
| 6 | 把結果併入報告，且**平台強制項一律標 P0**（見 `report-deliverables.md` 第 2.3 節） |
| 7 | 記錄每項的來源與日期，供下次改版時重查 |

### 6.1 常見的漏檢

| 漏檢項 | 為什麼常漏 |
|--------|-----------|
| **各平台分別檢查** | 假設「PC 過了主機也會過」。要求差異很大 |
| **同一平台的不同機型** | 掌機／家用機、舊世代／新世代的要求可能不同 |
| **遊戲的 web 周邊** | 官網、商店頁、帳號管理、客服頁面適用 web 的無障礙要求，且常被完全遺漏 |
| **更新版本的重新檢查** | 認證要求會改版；上次過了不代表這次過 |
| **DLC 與活動內容** | 可能需另行檢查 |
| **雲端遊玩／串流** | 輸入延遲、壓縮對文字可讀性的影響（見 `accessibility-review.md` 第 4 節） |

---

## 7. 與其他指引的關係

| 情境 | 也要讀 |
|------|--------|
| 平台的無障礙要求 | `accessibility-review.md`（注意區分法規／平台／指引三層） |
| 平台的文字與語言要求 | `localization-usability.md` |
| 平台要求的嚴重度排序 | `report-deliverables.md` 第 2.3 節（平台強制項一律 P0） |
| 引用平台文件的標註方式 | `verification-policy.md` 第 1、10 節 |
| 按鍵慣例與 UI 一致性 | `ui-heuristics.md` 第 2 節第 4 條 |

---

## 8. 這份指引做不到什麼

- **不含任何主機平台認證文件的內容。** 這是本指引最重要的邊界。本 Power 不持有、不引用、不推測。
- **不預測審核結果。** 「這樣會不會被退件」一律 `UNVERIFIED`，須由平台方回覆。
- **不提供具體的觸控目標尺寸、安全區數值等。** 這些必須當次從官方文件查證並標日期，見第 2.1 節。
- **不是法律意見。** 涉及消費者保護、電子商務、內容分級的法規義務須由律師判斷。
- **不含完整的平台清單。** 第 2 節列出常見平台的公開入口；未列出的平台一律標 `UNVERIFIED` 並說明查證途徑。
- **不代替開發者帳號。** 保密文件的核對必須由持有帳號者執行。
- **不追蹤平台文件的改版。** 第 2 節的連結與內容會變動，重要決策前應重讀並更新查核日期。
