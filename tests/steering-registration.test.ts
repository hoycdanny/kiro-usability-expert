import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { read, steeringFiles, EXPECTED_READMES } from './helpers';

/**
 * Steering registration and bilingual headers.
 *
 * A steering file that exists but is not registered in POWER.md will never be
 * loaded, so it is dead weight that still has to be maintained. A steering file
 * registered in POWER.md but absent from disk sends the agent looking for
 * something that is not there. Both directions are tested.
 *
 * Because the steering bodies are in Traditional Chinese, each file also has to
 * carry a bilingual file-purpose comment and an English summary so a reader
 * without Chinese can tell what is in it and where its boundary lies.
 */

const powerMd = read('POWER.md');
const files = steeringFiles();

describe('steering registration', () => {
  it('at least one steering file exists', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  /**
   * Property: every steering file on disk is referenced by POWER.md.
   */
  it('Property: every steering file is registered in POWER.md', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: files.length - 1 }), (index) => {
        const file = files[index];
        expect(powerMd, `POWER.md must reference steering/${file}`).toContain(
          `steering/${file}`
        );
      }),
      { numRuns: 200 }
    );
  });

  it('every steering path referenced in POWER.md exists on disk', () => {
    const referenced = new Set(
      [...powerMd.matchAll(/steering\/([a-z0-9-]+\.md)/g)].map((m) => m[1])
    );
    for (const name of referenced) {
      expect(files, `POWER.md references steering/${name} which does not exist`).toContain(name);
    }
  });

  it('the entry steering file is designated as the entry point in POWER.md', () => {
    expect(files, 'usability-general.md must exist').toContain('usability-general.md');
    expect(powerMd, 'POWER.md must direct the agent to read the entry file first').toMatch(
      /usability-general\.md/
    );
    expect(powerMd, 'POWER.md must state a Steering-First behaviour').toMatch(/Steering-First/);
  });

  it('verification-policy.md exists and is registered', () => {
    expect(files).toContain('verification-policy.md');
    expect(powerMd).toContain('steering/verification-policy.md');
  });
});

describe('steering bilingual headers', () => {
  it('Property: every steering file has frontmatter with inclusion: auto', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: files.length - 1 }), (index) => {
        const file = files[index];
        const content = read(`steering/${file}`);
        expect(content.startsWith('---\n'), `${file} must open with frontmatter`).toBe(true);
        expect(content, `${file} must declare inclusion: auto`).toMatch(
          /^---\ninclusion: auto\n---/
        );
      }),
      { numRuns: 200 }
    );
  });

  it('Property: every steering file carries a bilingual file-purpose comment', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: files.length - 1 }), (index) => {
        const file = files[index];
        const content = read(`steering/${file}`);
        expect(content, `${file} must carry a File Purpose comment`).toMatch(
          /<!-- File Purpose \/ 本檔案用途: .+ \/ .+ -->/
        );
      }),
      { numRuns: 200 }
    );
  });

  it('Property: every steering file carries an English summary', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: files.length - 1 }), (index) => {
        const file = files[index];
        const content = read(`steering/${file}`);
        expect(content, `${file} must carry an English Summary block`).toContain(
          '> **English Summary**:'
        );
      }),
      { numRuns: 200 }
    );
  });

  it('the English summary is substantive, not a placeholder', () => {
    for (const file of files) {
      const content = read(`steering/${file}`);
      const match = content.match(/> \*\*English Summary\*\*: (.+)/);
      expect(match, `${file} English Summary must be present`).not.toBeNull();
      expect(
        match![1].length,
        `${file} English Summary is too short to orient a reader`
      ).toBeGreaterThan(120);
    }
  });

  it('the file-purpose comment sits immediately after the H1', () => {
    for (const file of files) {
      const lines = read(`steering/${file}`)
        .split('\n')
        .filter((l) => l.trim().length > 0);
      const h1Index = lines.findIndex((l) => l.startsWith('# '));
      expect(h1Index, `${file} must have an H1`).toBeGreaterThan(-1);
      expect(lines[h1Index + 1], `${file} File Purpose comment placement`).toContain(
        'File Purpose'
      );
    }
  });

  it('every steering file states an explicit boundary section', () => {
    for (const file of files) {
      const content = read(`steering/${file}`);
      expect(
        content,
        `${file} must state what it cannot do (a "做不到什麼" section)`
      ).toMatch(/做不到什麼/);
    }
  });

  it('steering files are not referenced by the README language switcher filenames', () => {
    // Guards against a copy-paste error that would make a steering file look like a README.
    const readmeNames = EXPECTED_READMES.map((r) => r.file);
    for (const file of files) {
      expect(readmeNames, `${file} collides with a README filename`).not.toContain(file);
    }
  });
});
