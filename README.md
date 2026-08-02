# Kiro Usability Expert

[English](README.md) | [繁體中文](README_ZH.md) | [简体中文](README_CN.md) | [日本語](README_JP.md) | [한국어](README_KR.md)

> **Note on language availability**: READMEs are available in 5 languages and are kept structurally parallel so a change in one is easy to mirror in the others. Steering files (domain knowledge) are written in Traditional Chinese, each with a bilingual file-purpose comment and an English summary block at the top. You do not need to read the steering files directly — the Power responds in whatever language you use. If you hit a language barrier, please open an issue.

Turn your IDE into a game usability consultant. This Power covers first-time user experience (FTUE) evaluation, friction and drop-off analysis, game UI heuristics, accessibility review, telemetry instrumentation design, human playtest design, and report delivery — with **13** domain knowledge files and **8** loadable templates.

**Type: Knowledge Base Power** (pure knowledge layer, no MCP server, no external dependencies).

**Scope: engine-agnostic and genre-agnostic.** Unity, Unreal, Godot, Cocos, PixiJS, in-house engines; web, mobile, console, PC, VR; any genre, and also software with gamified elements. Where a recommendation only holds for a specific engine or genre, the Power says so.

---

## ⚠️ The most important thing about this Power

**An AI cannot play your game.**

It has no hands, no eyes, no vestibular system, no muscle memory. It does not get tired and it does not quit after the eleventh failure.

So this Power provides **evaluation frameworks and research design, not a substitute for testing with real people**. This is not boilerplate disclaiming — it is a technical fact that determines the output format. Everything this Power produces is one of three things:

| Output type | Meaning |
|---|---|
| **Candidate hypothesis** | "There may be a problem here, because X. Verify with method Y." |
| **Research design** | "To answer that question: which method, whom to recruit, what sample size, what to ask, what to record." |
| **Statically verifiable fact** | "This setting does not exist." "This font size is 14." "This behaviour is not instrumented." |

It is **never** "players will find this hard", "this feels bad", or "this is more fun".

Stating that boundary clearly is worth more than adding fifty more heuristics. The full capability boundary table is in [`POWER.md`](POWER.md).

---

## Why game usability is not software usability

In ordinary software, any difficulty is a defect. In games, **difficulty may be the product**.

|  | Ordinary software | Games |
|---|---|---|
| Status of difficulty | Always a defect | **May be the product** |
| Efficiency | Higher is better | Too high destroys the experience |
| Information disclosure | Clearer is better | **Deliberate concealment** is a core mechanic |
| Time pressure | Should be removed | **Deliberately applied** as a core mechanic |
| Failure | Should be prevented | **Necessary** — the source of learning and tension |

So the first step is not finding difficulty but **classifying** it:

```
Player fails / stalls / quits at X
  ├─ What they wanted to do was blocked by UI, feedback or information
  │     → unintentional difficulty = usability defect ✅
  ├─ They know what to do and how, but lack the skill
  │     → intentional difficulty = design challenge ❌ not a defect
  └─ They cannot tell what they did wrong
        → the challenge is intentional, but "cannot identify the cause of
          failure" is a defect
```

The third case is the most valuable finding in practice: **"hard" is fine, "no idea why I died" is not.**

Classifying requires design intent, and design intent exists only in the designer's head. So when intent is unconfirmed this Power gives a **dual conclusion** rather than guessing. Misreporting a deliberately designed challenge as a defect is the easiest and most credibility-damaging mistake available, and the severity rubric enforces this: **a finding whose intent is unconfirmed cannot be rated P0.**

---

## Why the knowledge lives in a Power, not an agent prompt

The upstream project uses a two-layer architecture: **agents are the coordination layer** (who does what, when, and under which contract), **Powers are the domain knowledge layer** (how this domain is actually done correctly).

The reason is empirical. That project's `unity-team` accumulated **7 references to APIs that do not exist** in its prompt. Knowledge hand-copied into a prompt goes stale; knowledge in a Power can be maintained independently of any one project.

So do not copy this repository's content back into an agent prompt. The agent reads it when needed.

---

## Contents

### 13 steering files

Kiro loads only the steering file relevant to the task, so the files are deliberately narrow and single-purpose.

| File | Responsibility |
|---|---|
| **`usability-general.md`** | **Entry point — read first for any task.** Honest boundary, intentional/unintentional difficulty classification, five-stage process, glossary, routing table |
| **`verification-policy.md`** | **Epistemic discipline.** Confidence levels, source authority order, six evidence levels, what must be verified by humans, forbidden inferences, expiring-claims register, industry folklore numbers that must not be cited |
| `onboarding-evaluation.md` | FTUE six-segment model, whether a tutorial is warranted at all, cognitive load inventory, cost of each tutorial format, hint-free retest design |
| `friction-analysis.md` | Eight friction categories and elimination order, **signal ambiguity table**, 14 confounds, what is possible with source code only |
| `ui-heuristics.md` | World layer vs interface layer, **per-item applicability ruling on Nielsen's ten**, game-specific heuristics G1–G16, UI taxonomy, evaluation procedure |
| `accessibility-review.md` | Legal / platform / guideline layer separation, CVAA, EAA, WCAG, **why there is no universal numeric threshold**, per-impairment checklists, limits of automated tooling |
| `telemetry-instrumentation.md` | Instrumentation gap inventory, usability vs business telemetry, mandatory common fields, four minimum event sets, 15 common instrumentation errors |
| `localization-usability.md` | Text expansion, string composition anti-patterns, RTL, CJK typesetting rules, subtitle timing, **pseudolocalization** |
| `playtest-protocol.md` | Method selection, **sample size mathematics**, recruitment and screening, moderator script, **question phrasings to avoid**, controlled observation tags |
| `research-ethics-consent.md` | Ten mandatory disclosures, **minors as participants**, recording tiers, participants with disabilities, the NDA/consent tension |
| `report-deliverables.md` | **Three-axis severity rubric**, **observation/interpretation/recommendation separation**, seven-chapter report structure, 13 anti-patterns |
| `platform-requirements.md` | Three classes of requirement, publicly verifiable sources, **how to handle NDA-protected certification documents**, written enquiry |
| `language-zh-tw.md` | Language selection, terminology handling, output language conventions |

### 8 loadable templates

Files under `templates/` **actually exist** — they are not planned paths.

| File | Purpose |
|---|---|
| `checklists/onboarding-review.json` | FTUE six-segment static checklist + cognitive load inventory |
| `checklists/ui-heuristic-evaluation.json` | Heuristic evaluation record sheet |
| `checklists/accessibility-review.json` | Per-impairment accessibility checklist with layer tagging |
| `instrumentation/ftue-telemetry-schema.json` | Usability telemetry event schema |
| `protocols/moderated-playtest-script.md` | Moderator script and observation record sheet |
| `protocols/consent-form-outline.md` | Informed consent structural outline |
| `reports/usability-findings-report.json` | Structured findings delivery format |
| `reports/severity-rubric.json` | Three-axis severity rubric and override rules |

> `consent-form-outline.md` is a **structural outline, not a usable legal document**. Wording must be confirmed by counsel.

### 8 workflows

FTUE evaluation · friction and drop-off analysis · UI heuristic evaluation · accessibility review · instrumentation design · human playtest design · localization usability check · report delivery

Step-by-step in [`POWER.md`](POWER.md).

---

## Design characteristics

### Every expiring claim carries a checked date

Current checked date: **2026-08-02**. The maintenance register is in `steering/verification-policy.md`.

Confidence levels follow the convention shared across this Power family:

| Level | Definition |
|---|---|
| `HIGH` | Read directly from an official primary source, publicly retrievable, link included |
| `MEDIUM` | Credible but secondary, or a primary source exists but was not read. **Must not be used as an acceptance criterion** |
| `UNVERIFIED` | Industry folklore, marketing material, blogs, or this Power's own inference. **Only usable to decide what to go and check** |

### Industry numbers that are explicitly listed as uncitable

This is one of the more unusual sections (`verification-policy.md`). All of the following are tagged `UNVERIFIED`:

- "Players decide in the first 30/60 seconds" — no primary research found
- "D1 retention of X% is healthy" — baselines vary wildly by genre, platform and region
- "No more than 7±2 options" — Miller (1956) was about short-term memory chunk recall, **not a menu design rule**
- "Text must be at least X px" — depends on viewing distance, screen size, contrast, moving backgrounds
- "Shorter tutorials are better" — contradicted by Andersen et al. (CHI 2012)

### Six evidence levels travel with every finding

`direct_observation` › `instrumented` › `self_report` › `artifact_inspection` › `inference` › `assumption`

Three hard lines:

1. **`artifact_inspection` can never produce an experience conclusion.** Reading the code and learning the tutorial is unskippable is a fact; saying "so veterans will find it annoying" is `inference`
2. **`instrumented` tells you what happened, never why**
3. **When `self_report` and `direct_observation` disagree, record both.** A participant saying "it was fine" after eleven retries is itself the most valuable finding

### Severity is scored, not felt

Three axes (frequency × impact × workaround, each 1–3) map to `P0`–`P3`, with three override rules: safety issues escalate, mandatory legal or platform requirements are always P0, and **unconfirmed intent caps a finding at P1**. A severity without a recorded rationale is treated as no severity at all.

---

## Installation

Kiro → Powers panel → install from:

```
https://github.com/hoycdanny/kiro-usability-expert
```

After installation you should have:

```
~/.kiro/powers/installed/kiro-usability-expert/
├── POWER.md
├── mcp.json          (empty mcpServers — this Power has no MCP)
├── hooks/            (auto-guidance on prompt submit)
├── steering/         (13 files)
└── templates/        (8 files)
```

**No further setup.** No MCP server, no external dependencies, no configuration.

### Language

The Power adapts to the language you use, with no configuration. When it cannot tell, it defaults to Traditional Chinese.

To pin a language, create `language-override.md` in your project's `.kiro/steering/`:

```markdown
---
inclusion: auto
---
# Language Override
- Respond in English for all interactions.
```

---

## Standalone use

You do not need the upstream multi-agent project. After installing, just ask:

- "Evaluate this game's onboarding" → Workflow 1
- "Why are players dropping off at level 3?" → Workflow 2 (it will first ask what evidence you have)
- "Check this UI for usability problems" → Workflow 3 (it will first ask who the target audience is)
- "We are launching in the EU — what accessibility requirements apply?" → Workflow 4
- "What should I instrument to analyse where players get stuck?" → Workflow 5
- "Design a playtest — how many participants?" → Workflow 6
- "The Japanese build's layout is broken" → Workflow 7
- "Turn these findings into a report" → Workflow 8

**It will ask you questions first.** Target audience, scope, development stage, available evidence, which difficulties are deliberate — without answers to those seven items, any conclusion is invalid.

---

## Integrating with the multi-agent studio

1. **Install** the Power (above)
2. **`.kiro/steering/global/powers-registry.md`**: add a row mapping `usability-tester` → `kiro-usability-expert`
3. **`usability-tester`'s `.md`**: add a "domain knowledge source" section plus a task-area → steering-file table, and state the precedence for conflicting guidance:

   **Observed player behaviour > mandatory legal and platform requirements > this Power > existing project conventions**

4. **Delete the hand-copied knowledge in the agent prompt that this Power replaces** — the step most likely to be skipped, and skipping it leaves a second copy that will go stale

### Requirements when delivering upstream

| Requirement | Detail |
|---|---|
| **Structured output preferred** | Use the schema in `templates/reports/usability-findings-report.json` |
| **`evidence_level` is mandatory** | Upstream uses it to decide whether to relay a conclusion to the user |
| **Relay the boundary verbatim** | Cannot play, cannot judge fun, cannot give legal advice — **these limits must reach the end user** |
| **Never upgrade unverified items** | Upstream must not relay `inference` as fact |

### Verifying the integration

Delegate a diagnostic task to `usability-tester` via a subagent and ask it to report which steering files it read and to quote a specific line from one of them.

**If it cannot quote anything specific, it did not actually read them.**

---

## Development

This repository ships structural tests that check the Power's own consistency — that every steering file is registered in `POWER.md`, that all five READMEs link to each other, that referenced template paths exist, and that the controlled vocabularies stay in sync.

```bash
npm install
npm test          # vitest --run
npm run typecheck # tsc --noEmit
```

See [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

## Maintenance

The content in this Power expires. When maintaining it:

1. Re-read the claims register in `steering/verification-policy.md`
2. Re-verify each primary source and update the checked date
3. **Downgrade anything not re-checked within 12 months to `UNVERIFIED`**
4. Pay particular attention to the high-expiry items:
   - **Whether the EAA applies to video games** (member-state transposition and enforcement practice are still evolving)
   - **Accessible Games Initiative tags** (the set will expand)
   - **Game Accessibility Guidelines entries** (that site has no version number or changelog, so it must be re-read in full)
   - **Numeric values in public platform documentation** (touch target sizes, safe areas)
5. Update `CHANGELOG.md`

---

## Related

- Upstream project: [kiro-multi-agent-game-studio](https://github.com/hoycdanny/kiro-multi-agent-game-studio)
- Sibling Knowledge Base Powers: [`kiro-gaming-wallet-expert`](https://github.com/hoycdanny/kiro-gaming-wallet-expert) · [`kiro-slot-game-expert`](https://github.com/hoycdanny/kiro-slot-game-expert) · [`kiro-fish-game-expert`](https://github.com/hoycdanny/kiro-fish-game-expert)

## License

MIT
