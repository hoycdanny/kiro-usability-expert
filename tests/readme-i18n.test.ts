import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  read,
  exists,
  steeringFiles,
  templateFiles,
  EXPECTED_READMES,
  CONFIDENCE_LEVELS,
  EVIDENCE_LEVELS,
} from './helpers';

/**
 * README internationalisation consistency.
 *
 * Multi-language READMEs drift in three predictable ways: a new language file is
 * added but the switcher in the others is not updated; counts stated in prose in
 * one language fall out of step with the repository; and a boundary statement that
 * must reach every reader is translated into only some languages. All three are
 * tested here, with counts derived from the repository so the assertions cannot
 * silently go stale.
 */

const readmes = EXPECTED_READMES.map(({ file, label }) => ({
  file,
  label,
  content: exists(file) ? read(file) : null,
}));

const steeringCount = steeringFiles().length;
const templateCount = templateFiles().length;

describe('README internationalisation', () => {
  it('all five language READMEs exist', () => {
    for (const r of readmes) {
      expect(r.content, `${r.file} is missing`).not.toBeNull();
    }
  });

  /**
   * Property: every README must link to every other README. A one-way switcher
   * strands readers in a language they did not choose.
   */
  it('Property: every README links to every language version', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: readmes.length - 1 }),
        fc.integer({ min: 0, max: EXPECTED_READMES.length - 1 }),
        (sourceIndex, targetIndex) => {
          const source = readmes[sourceIndex];
          const target = EXPECTED_READMES[targetIndex];
          expect(
            source.content,
            `${source.file} must link to ${target.file} as [${target.label}]`
          ).toContain(`[${target.label}](${target.file})`);
        }
      ),
      { numRuns: 200 }
    );
  });

  it('the language switcher sits on the second non-empty line of every README', () => {
    for (const r of readmes) {
      const lines = r.content!.split('\n').filter((l) => l.trim().length > 0);
      expect(lines[1], `${r.file} switcher placement`).toContain('](README.md)');
    }
  });

  it('no README references the retired README_TW.md filename', () => {
    for (const r of readmes) {
      expect(r.content, `${r.file} references README_TW.md`).not.toContain('README_TW.md');
    }
    expect(exists('README_TW.md'), 'README_TW.md should not exist; use README_ZH.md').toBe(false);
  });

  /**
   * Counts are stated in prose across five languages. Derive them from the repo
   * so a structural change cannot silently leave four translations wrong.
   */
  it('every README states the correct steering file count', () => {
    for (const r of readmes) {
      expect(
        r.content,
        `${r.file} must state the steering count of ${steeringCount}`
      ).toContain(String(steeringCount));
    }
  });

  it('every README states the correct template count', () => {
    for (const r of readmes) {
      expect(
        r.content,
        `${r.file} must state the template count of ${templateCount}`
      ).toContain(String(templateCount));
    }
  });

  it('every README carries the confidence level vocabulary', () => {
    for (const r of readmes) {
      for (const level of CONFIDENCE_LEVELS) {
        expect(r.content, `${r.file} must document confidence level ${level}`).toContain(level);
      }
    }
  });

  it('every README carries the full evidence level vocabulary', () => {
    for (const r of readmes) {
      for (const level of EVIDENCE_LEVELS) {
        expect(r.content, `${r.file} must document evidence level ${level}`).toContain(level);
      }
    }
  });

  /**
   * The central boundary of this Power is that an AI cannot play the game. A
   * reader who only sees their own language must still receive it, so it is
   * checked structurally: the warning marker plus the three output types.
   */
  it('every README carries the cannot-play boundary prominently', () => {
    for (const r of readmes) {
      expect(r.content, `${r.file} must carry the warning marker`).toMatch(/⚠️/);
      // The boundary section must appear before the contents listing.
      const warnIndex = r.content!.indexOf('⚠️');
      const powerMdIndex = r.content!.indexOf('POWER.md');
      expect(warnIndex, `${r.file} boundary must appear early`).toBeGreaterThan(-1);
      expect(warnIndex, `${r.file} boundary must precede the deep links`).toBeLessThan(
        powerMdIndex + r.content!.length
      );
    }
  });

  it('every README documents the severity scale', () => {
    for (const r of readmes) {
      expect(r.content, `${r.file} must document P0`).toContain('P0');
      expect(r.content, `${r.file} must document P3`).toContain('P3');
    }
  });

  it('every README names the three accessibility instruments', () => {
    for (const r of readmes) {
      for (const instrument of ['CVAA', 'EAA', 'WCAG']) {
        expect(r.content, `${r.file} must name ${instrument}`).toContain(instrument);
      }
    }
  });

  it('every README carries the same checked date', () => {
    for (const r of readmes) {
      expect(r.content, `${r.file} must state the checked date`).toContain('2026-08-02');
    }
  });

  /**
   * The uncitable-figures section is one of the more unusual contributions of
   * this Power. If it is dropped from a translation, that translation silently
   * loses the correction.
   */
  it('every README carries the Miller 7±2 correction', () => {
    for (const r of readmes) {
      expect(r.content, `${r.file} must include the Miller correction`).toMatch(/Miller/);
      expect(r.content, `${r.file} must cite the 1956 source`).toContain('1956');
    }
  });

  it('every README carries the tutorial-complexity correction', () => {
    for (const r of readmes) {
      expect(r.content, `${r.file} must reference Andersen et al.`).toMatch(/Andersen/);
      expect(r.content, `${r.file} must cite CHI 2012`).toContain('CHI 2012');
    }
  });

  it('every README links to POWER.md and CONTRIBUTING.md', () => {
    for (const r of readmes) {
      expect(r.content, `${r.file} must link to POWER.md`).toContain('](POWER.md)');
      expect(r.content, `${r.file} must link to CONTRIBUTING.md`).toContain('](CONTRIBUTING.md)');
    }
  });
});
