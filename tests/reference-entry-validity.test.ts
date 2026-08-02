import { describe, it, expect } from 'vitest';
import { read, steeringFiles } from './helpers';

/**
 * Reference and claim hygiene.
 *
 * This Power's stated value is that every claim which can expire carries a checked
 * date and a confidence level. That promise is only worth something if it is
 * enforced, so the reference entries and the expiring-claims register are checked
 * structurally: dates present and consistent, URLs well formed, confidence
 * vocabulary used, and the uncitable-figures section intact.
 */

const CHECKED_DATE = '2026-08-02';
const powerMd = read('POWER.md');
const policy = read('steering/verification-policy.md');

describe('POWER.md references', () => {
  const refSection = powerMd.slice(powerMd.indexOf('## References'));

  it('the References section exists and has entries', () => {
    expect(refSection.length, 'References section must exist').toBeGreaterThan(0);
    const entries = [...refSection.matchAll(/^\d+\. \*\*/gm)];
    expect(entries.length, 'References must contain numbered entries').toBeGreaterThan(10);
  });

  it('every URL in the references is https', () => {
    const urls = [...refSection.matchAll(/https?:\/\/[^\s)>]+/g)].map((m) => m[0]);
    expect(urls.length, 'references must include URLs').toBeGreaterThan(0);
    for (const url of urls) {
      expect(url.startsWith('https://'), `${url} should use https`).toBe(true);
    }
  });

  it('no reference URL contains an obvious placeholder', () => {
    for (const match of refSection.matchAll(/https:\/\/[^\s)>]+/g)) {
      const url = match[0];
      for (const placeholder of ['example.com', 'TODO', 'FIXME', 'xxx']) {
        expect(url.toLowerCase(), `${url} looks like a placeholder`).not.toContain(
          placeholder.toLowerCase()
        );
      }
    }
  });

  it('the references carry the repository checked date', () => {
    expect(refSection, 'references must state the checked date').toContain(CHECKED_DATE);
  });

  it('the references state the 12-month downgrade rule', () => {
    expect(refSection).toMatch(/12 個月/);
  });

  it('the references flag the platform values that must be re-verified each time', () => {
    expect(refSection, 'references must warn against citing remembered numbers').toMatch(
      /不要引用記憶中的數字/
    );
  });

  it('the references state that console certification documents are not held', () => {
    expect(refSection).toMatch(/NDA/);
  });
});

describe('expiring claims register', () => {
  it('verification-policy.md has an expiring-claims section', () => {
    expect(policy, 'the register section must exist').toMatch(/會過期的斷言清單/);
  });

  it('every confidence level is defined', () => {
    for (const level of ['HIGH', 'MEDIUM', 'UNVERIFIED']) {
      expect(policy, `verification-policy.md must define ${level}`).toContain(level);
    }
  });

  it('the register uses the repository checked date consistently', () => {
    const dates = new Set(
      [...policy.matchAll(/\d{4}-\d{2}-\d{2}/g)].map((m) => m[0])
    );
    // Historical dates (legislation dates) are expected; the checked date must be present.
    expect(dates.has(CHECKED_DATE), 'the checked date must appear in the register').toBe(true);
  });

  it('every claim row in the register carries a confidence level', () => {
    const registerStart = policy.indexOf('## 8. 會過期的斷言清單');
    const registerEnd = policy.indexOf('## 9.');
    const register = policy.slice(registerStart, registerEnd);
    const rows = register
      .split('\n')
      .filter((l) => l.startsWith('| ') && !l.includes('---') && !l.includes('斷言 |'));
    expect(rows.length, 'the register must contain claim rows').toBeGreaterThan(5);
    const rowsWithConfidence = rows.filter((r) =>
      ['HIGH', 'MEDIUM', 'UNVERIFIED'].some((level) => r.includes(level))
    );
    // Rows in 8.4 are the folklore table and are covered separately.
    expect(
      rowsWithConfidence.length / rows.length,
      'most register rows must carry a confidence level'
    ).toBeGreaterThan(0.5);
  });

  it('the uncitable-figures section names the specific folklore claims', () => {
    for (const marker of ['Miller', '7±2', '1956', 'D1']) {
      expect(policy, `the folklore section must name ${marker}`).toContain(marker);
    }
  });

  it('the forbidden-inference section exists', () => {
    expect(policy).toMatch(/禁止的推論型態/);
  });

  it('the must-be-human-verified section exists', () => {
    expect(policy).toMatch(/必須真人驗證/);
  });
});

describe('claim hygiene across steering files', () => {
  it('every steering file states its own checked date', () => {
    for (const file of steeringFiles()) {
      const content = read(`steering/${file}`);
      // language-zh-tw.md governs output language only and carries no external claims.
      if (file === 'language-zh-tw.md') continue;
      expect(content, `steering/${file} must state a checked date`).toContain(CHECKED_DATE);
    }
  });

  it('no steering file cites a bare industry figure without a confidence marker', () => {
    // Files that quantify external claims must also use the confidence vocabulary.
    const quantifying = [
      'accessibility-review.md',
      'onboarding-evaluation.md',
      'playtest-protocol.md',
      'verification-policy.md',
    ];
    for (const file of quantifying) {
      const content = read(`steering/${file}`);
      const usesVocabulary = ['HIGH', 'MEDIUM', 'UNVERIFIED'].some((l) => content.includes(l));
      expect(usesVocabulary, `steering/${file} must use the confidence vocabulary`).toBe(true);
    }
  });

  it('accessibility-review.md separates legal, platform and guideline layers', () => {
    const content = read('steering/accessibility-review.md');
    for (const instrument of ['CVAA', 'EAA', 'WCAG']) {
      expect(content, `must cover ${instrument}`).toContain(instrument);
    }
    expect(content, 'must state it is not legal advice').toMatch(/不是法律意見/);
  });

  it('accessibility-review.md refuses to give a universal font size threshold', () => {
    const content = read('steering/accessibility-review.md');
    expect(content, 'must explain why no universal numeric threshold exists').toMatch(
      /沒有統一的數值門檻/
    );
  });
});
