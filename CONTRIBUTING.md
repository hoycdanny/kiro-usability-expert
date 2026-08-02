# Contributing Guidelines

Thank you for your interest in contributing. Whether it's a bug report, a new steering file, a correction to a claim, or an additional translation, contributions and feedback are welcome.

Please read this document before opening an issue or pull request.

## Reporting problems

Use the GitHub issue tracker. Before filing, check existing open and recently closed issues.

For this Power specifically, the most valuable reports are:

- **A claim that has expired.** Every claim that can go stale carries a checked date and a confidence level. If a regulation changed, a guideline was revised, or a cited source moved, that is a bug. Include the new primary source.
- **A claim that cannot be verified.** If a stated `HIGH` confidence claim cannot be traced to the linked primary source, it is mislabelled.
- **A boundary that is being overstepped.** If the Power produced an experience conclusion from static inspection, inferred a cause from a telemetry signal, or reported a deliberately designed challenge as a defect, that is a defect in the steering.
- **A translation that has drifted.** If one README says something the others do not, say which.

## Contributing via pull requests

Before sending a pull request, please ensure that:

1. You are working against the latest source on the *main* branch.
2. You have checked existing open and recently merged pull requests.
3. You have opened an issue to discuss any significant change.
4. `npm test` and `npm run typecheck` pass.

```bash
npm install
npm test          # vitest --run
npm run typecheck # tsc --noEmit
```

## Project-specific guidelines

This project is a **Knowledge Base Power**: pure domain knowledge, no MCP server, no runtime source code. The tests validate the Power's own internal consistency rather than any application behaviour.

### Steering files (`steering/`)

These are domain knowledge documents, written in Traditional Chinese.

- **Single responsibility.** Kiro loads only the steering file relevant to the task, so a file that covers three topics wastes context on two of them. Do not move content between files without updating the cross-references.
- **Include both English and Chinese descriptions in the file-purpose comment.** Every file carries `<!-- File Purpose / 本檔案用途: <English> / <中文> -->` immediately after the H1, plus a `> **English Summary**:` block substantive enough to orient a reader without Chinese, including the file's boundary. Both are enforced by `tests/steering-registration.test.ts`.
- **Register new files in `POWER.md`.** A steering file not listed in the steering index will never be loaded. Enforced by tests.
- **Add the routing entry to the hooks.** Both hook files carry a routing table that must list every steering file. The two hook formats must carry an identical prompt. Enforced by `tests/hook-steering-sync.test.ts`.
- **Every file needs a "做不到什麼" section.** Stating the boundary is the point of this Power, not an afterthought. Enforced by tests.
- **Every file states its checked date.** Currently `2026-08-02`.
- **Give executable specifics, not principles.** "Improve onboarding" is not guidance; "at least 4 of 5 participants with no genre experience complete task T within 3 minutes with no hints" is.

### Claims and sources

- **Every claim that can expire carries a checked date, a confidence level, and a link.** `HIGH` requires reading the primary source. `MEDIUM` means credible but secondary, or the primary source exists but was not read. `UNVERIFIED` means folklore or inference, usable only to decide what to check.
- **Do not upgrade a confidence level without reading the primary source.** Industry blogs, aggregator sites and another AI's output do not upgrade anything.
- **Do not add an industry figure without a traceable source.** If a number is widely repeated but has no primary source, it belongs in the uncitable-figures section of `verification-policy.md`, not in a recommendation.
- **Do not cite the contents of NDA-protected platform certification documents.** Identify which document to read instead.

### Templates (`templates/`)

- JSON templates must parse, declare `template_id` (matching the filename), `schema_version` and `checked_date`.
- Do not use a `$schema` key.
- Keys and controlled-vocabulary values stay in English; narrative fields follow the user's language.
- **Worked examples must be internally consistent.** An example whose stated severity disagrees with its own three-axis score teaches the wrong thing, and templates get copied. Enforced by `tests/template-validity.test.ts`.
- Controlled vocabularies must match `verification-policy.md`. Adding an evidence level means updating the steering file, the templates and `tests/helpers.ts` together.

### Multilingual READMEs

If you modify `README.md`, consider whether the same change should be reflected in `README_ZH.md`, `README_CN.md`, `README_JP.md` and `README_KR.md`.

The five versions are kept **structurally parallel** so a change in one is easy to mirror. `tests/readme-i18n.test.ts` enforces:

- All five files exist and every one links to every other with the exact `[label](file)` switcher
- The switcher sits on the second non-empty line
- Stated counts match the repository (derived from the filesystem, so they cannot go stale)
- The confidence and evidence vocabularies, the severity scale, the accessibility instruments, the checked date, the cannot-play boundary, and the Miller and Andersen corrections are present in every language

Adding a sixth language means updating `EXPECTED_READMES` in `tests/helpers.ts` and the switcher in all existing files.

### POWER.md

- Frontmatter must declare `name`, `displayName`, `description` and `keywords`.
- Required sections and contiguous workflow and reference numbering are enforced by `tests/power-md-structure.test.ts`.
- Every template on disk must be referenced.

### Style

- Refer to the human being assisted as "the developer" or "the user", not "you", inside steering files.
- No superlatives or unverifiable claims about impact.
- Correct incorrect premises rather than working around them.

## Licensing

By contributing, you agree that your contributions will be licensed under the MIT License, as stated in [`LICENSE`](LICENSE).
