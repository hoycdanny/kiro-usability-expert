# 遊戲可用性評估專家

`kiro-usability-expert` · Kiro Power · **Knowledge Base** 型態 · 優先度 **P3**

> ✅ **內容已撰寫完成**（`POWER.md` ＋ 8 份 steering）。本 README 保留為建置規格與整合指引。

服務於 [kiro-multi-agent-game-studio](https://github.com/hoycdanny/kiro-multi-agent-game-studio) 的 `usability-tester`。

---

## 這個 Power 要解決什麼

這個 Power 最重要的是它的**誠實邊界**：agent 不能真的玩遊戲，所以它提供的是評估框架與 playtest 設計方法，而非替代真人測試。把這條邊界寫清楚，比提供更多啟發式更有價值。

## 為什麼知識要放在 Power 而不是 agent prompt

上游專案採兩層架構：**agent 是組織層**（誰做、何時做、用什麼 Contract 交付給誰），**Power 是領域知識層**（這個領域實際上要怎麼正確做）。

原因是實證的：該專案的 `unity-team` 曾在 prompt 裡累積 **7 處實際不存在的 API**（`manage_asset(list)`、`manage_editor(action:"build")`、`manage_graphics(get_rendering_stats)` 等），其中「連線自檢先讀 `project_info`」還是基於一個不該假設存在的 resource。手抄在 prompt 裡的工具與領域知識會過時；放在 Power 裡才能獨立於專案持續更新。

所以這個 repo 的內容**不要複製回 agent prompt**，agent 需要時會來讀。

## 規格

| 項目 | 內容 |
|------|------|
| Power 名稱 | `kiro-usability-expert` |
| 型態 | **Knowledge Base Power**（純知識，無 MCP） |
| MCP server | 無（`mcpServers` 留空或不放 `mcp.json`） |
| 受益 agent | `usability-tester` |
| 參考範本 | [`kiro-gaming-wallet-expert`](https://github.com/hoycdanny/kiro-gaming-wallet-expert) — 結構直接照抄，維護才不會分裂 |
| 建議 keywords | `usability, onboarding, ux, playtest, accessibility, friction, heuristics` |

## 要寫的 steering 檔案（8 份）

Kiro 只會在需要時載入對應的 steering，所以**檔案要切得夠細、職責單一**，不要寫成一份大檔。

| 檔名 | 內容 | 完成 |
|------|---------|------|
| `advisory-engagement.md` | 入口。必問三前提（證據／類型／平台）、7 步排查順序、如何拒絕「幫我玩一下」、依 milestone 的交付物、與其他三條測試線的分工 | ☑ |
| `usability-general.md` | **agent 不能真的玩遊戲的完整說明與推論**、可量化 vs 只能人類判斷對照表、遙測給「哪裡」真人給「為什麼」、可用性與難度／功能／美感的分線 | ☑ |
| `onboarding-evaluation.md` | 機制清單為評估前提、每個機制的十項檢查、just-in-time vs 前載、可跳過×可重看四象限、認知負荷的可執行規則、教學軟鎖稽核 | ☑ |
| `friction-analysis.md` | 漏斗與穩健異常偵測、樣本量區間計算、存活者偏誤與五種混淆、**重試訊號的雙義性與事前分類**、無遙測時只能給假設、最小埋點規格 | ☑ |
| `playtest-design.md` | 質性 vs 量化、樣本量模型與其在遊戲上的失效條件、招募禁忌、think-aloud 兩種形式、任務設計、主持紀律、事前登記、偏見對照表、S1–S4 對映 | ☑ |
| `heuristics.md` | 遊戲專用啟發式十五條（各附「怎麼從規格檢查」與「失敗徵狀」）、為何通用 Web 原則不夠、**預測 vs 發現的判準**、啟發式抓不到的七類 | ☑ |
| `verification-policy.md` | **不能玩遊戲在驗證上的三個後果**、五級證據等級、禁止產出的陳述、Delivery Manifest 的 status 判定、結論證據需求速查 | ☑ |
| `language-zh-tw.md` | 語言慣例、可用性術語原文保留、**預測與發現的措辭必須不同**、比例一律附樣本量 | ☑ |

> 檔名與早期規劃略有調整：`ui-heuristics.md` → `heuristics.md`（清單涵蓋範圍不只 UI，也含回饋、學習、控制）、`playtest-protocol.md` → `playtest-design.md`，並新增入口檔 `advisory-engagement.md` 以對齊其他顧問型 Power。`accessibility-review.md` 未獨立成檔——無障礙的**設計檢查**已納入 `heuristics.md` §6（顏色、字級、時序要求、輸入替代），而**法定要求**依能力邊界交 `kiro-game-compliance-expert`，本 Power 不宣稱任何設計合規，獨立成檔會讓讀者誤以為本 Power 能做合規判斷。

### 三份必備

1. **入口檔**（`advisory-engagement.md`，基準原則與誠實聲明在 `usability-general.md`）——`POWER.md` 已明確指示「任何任務先讀這份」
2. **`verification-policy.md`**——來源層級（官方文件 > 產業指引 > 社群）與「會過期的斷言清單」
3. **`language-zh-tw.md`**——語言慣例，沿用既有 Power

## 驗證來源

遊戲無障礙指引（Game Accessibility Guidelines）、公開的遊戲可用性研究方法文獻。

> **每條可能過期的斷言都要標查核日期。** 這是既有 Power（`kiro-slot-game-expert`、`kiro-comfyui-accelerator`）最有價值的設計之一。

## `POWER.md` 該有什麼

```markdown
---
name: kiro-usability-expert
displayName: 遊戲可用性評估專家
description: 遊戲可用性的 Kiro Power，涵蓋新手引導評估、卡關點分析、遊戲 UI 啟發式、無障礙檢查與真人 playtest 設計
keywords: [usability, onboarding, ux, playtest, accessibility, friction, heuristics]
---

# 遊戲可用性評估專家

## Overview
（這個 Power 提供什麼、AI 層與知識層怎麼分工）

## 能力邊界（Knowledge Base 型態必須有）
（這個 Power 做不到什麼——上游 agent 會照實轉述給使用者）

## Core Behaviors
- 語言：回應使用者使用的語言
- **Steering-First：動手前先讀對應的 steering**


## Steering 索引
（任務領域 → steering 檔名的對照表）

## Error Handling
（常見失敗情境與處理方式）
```



## 完成後怎麼接進 multi-agent studio

1. **安裝** Power：Kiro → Powers 面板 → 來源 `https://github.com/hoycdanny/kiro-usability-expert`
2. **`.kiro/steering/global/powers-registry.md`**：在「Agent ↔ Power 對照表」加一列
3. **`usability-tester` 的 `.md`**：加「領域知識來源」章節 + 「任務領域 → steering 檔案」對照表（照 `unity-team.md` 的格式抄），並寫明規範衝突優先順序：**實際錯誤訊息 > Power > 本專案規範**
4. **刪掉 agent prompt 裡被本 Power 取代的手抄知識** — 這步最容易被跳過，但不刪就等於留了第二份會過時的副本，整個整合的意義就沒了


**驗證方式**：用 subagent 委派該 agent 做一次診斷任務，要它回報「讀了哪些 steering、引用其中一句具體內容」。**答不出具體內容就是沒真的讀到。**

## 完成度檢查清單

- [ ] `POWER.md` 有 frontmatter（`name` / `displayName` / `description` / `keywords`）
- [ ] 有入口 steering，且 `POWER.md` 明確指示先讀它
- [ ] 有 `verification-policy.md`
- [ ] 每條可能過期的斷言都標了查核日期
- [ ] 明確寫出**能力邊界**（這個 Power 做不到什麼）

- [ ] 安裝後 `~/.kiro/powers/installed/kiro-usability-expert/` 有 `POWER.md` + `steering/`
- [ ] `powers-registry.md` 已加列
- [ ] 對應 agent 已加「領域知識來源」+ 對照表
- [ ] **agent prompt 裡被取代的手抄知識已刪除**
- [ ] subagent 診斷測試能引用 steering 裡的具體內容

## 相關

- 上游專案：[kiro-multi-agent-game-studio](https://github.com/hoycdanny/kiro-multi-agent-game-studio)
- 完整建置規格（含全部 18 個尚缺 Power）：[`docs/missing-powers.md`](https://github.com/hoycdanny/kiro-multi-agent-game-studio/blob/main/docs/missing-powers.md)
- 參考範本：[`kiro-gaming-wallet-expert`](https://github.com/hoycdanny/kiro-gaming-wallet-expert)

## License

MIT
