import { describe, it, expect } from 'vitest';
import { read, steeringFiles, templateFiles } from './helpers';

/**
 * POWER.md structure.
 *
 * POWER.md is the only file the runtime is guaranteed to read, so the sections
 * that carry the Power's behaviour and its boundary have to be present. It also
 * has to have frontmatter, because that is what makes the Power discoverable in
 * the Powers panel.
 */

const powerMd = read('POWER.md');

describe('POWER.md frontmatter', () => {
  it('opens with YAML frontmatter', () => {
    expect(powerMd.startsWith('---\n')).toBe(true);
  });

  it('declares name, displayName, description and keywords', () => {
    const end = powerMd.indexOf('\n---', 4);
    expect(end, 'frontmatter must be closed').toBeGreaterThan(0);
    const frontmatter = powerMd.slice(4, end);
    for (const key of ['name:', 'displayName:', 'description:', 'keywords:']) {
      expect(frontmatter, `frontmatter must declare ${key}`).toContain(key);
    }
  });

  it('the declared name matches the repository name', () => {
    expect(powerMd).toMatch(/^name: kiro-usability-expert$/m);
  });
});

describe('POWER.md required sections', () => {
  const required = [
    'Overview',
    '能力邊界',
    'Core Behaviors',
    'Onboarding',
    'Steering 索引',
    'Workflow Guides',
    'Templates',
    'Error Handling',
    'References',
  ];

  for (const section of required) {
    it(`contains the ${section} section`, () => {
      expect(powerMd, `POWER.md must contain a ${section} section`).toContain(section);
    });
  }
});

describe('POWER.md boundary declarations', () => {
  it('states that the Power cannot play the game', () => {
    expect(powerMd, 'POWER.md must state the cannot-play boundary').toMatch(/AI 無法遊玩/);
  });

  it('states the three output types', () => {
    for (const kind of ['候選假設', '研究設計', '可靜態判定的事實']) {
      expect(powerMd, `POWER.md must name the output type ${kind}`).toContain(kind);
    }
  });

  it('states that it does not give legal advice', () => {
    expect(powerMd).toMatch(/法律意見/);
  });

  it('states that console certification documents are not held', () => {
    expect(powerMd).toMatch(/NDA/);
  });

  it('refuses to promise commercial outcomes', () => {
    expect(powerMd).toMatch(/留存/);
  });

  it('declares the conflict precedence order', () => {
    expect(powerMd, 'POWER.md must declare a precedence order').toMatch(/優先順序/);
  });
});

describe('POWER.md indexes match the repository', () => {
  it('every workflow is numbered contiguously from 1', () => {
    const numbers = [...powerMd.matchAll(/^### Workflow (\d+)/gm)].map((m) => Number(m[1]));
    expect(numbers.length, 'POWER.md must define workflows').toBeGreaterThan(0);
    expect(numbers).toEqual(Array.from({ length: numbers.length }, (_, i) => i + 1));
  });

  it('every template on disk is referenced in POWER.md', () => {
    for (const template of templateFiles()) {
      expect(powerMd, `POWER.md must reference ${template}`).toContain(template);
    }
  });

  it('every steering file appears in the steering index table', () => {
    const indexStart = powerMd.indexOf('## Steering 索引');
    const indexEnd = powerMd.indexOf('## Workflow Guides');
    expect(indexStart, 'steering index section must exist').toBeGreaterThan(-1);
    expect(indexEnd, 'workflow section must follow the index').toBeGreaterThan(indexStart);
    const table = powerMd.slice(indexStart, indexEnd);
    for (const file of steeringFiles()) {
      expect(table, `steering index must list ${file}`).toContain(file);
    }
  });

  it('references are numbered contiguously from 1', () => {
    const refStart = powerMd.indexOf('## References');
    expect(refStart, 'References section must exist').toBeGreaterThan(-1);
    const refs = powerMd.slice(refStart);
    const numbers = [...refs.matchAll(/^(\d+)\. \*\*/gm)].map((m) => Number(m[1]));
    expect(numbers.length, 'References must contain entries').toBeGreaterThan(0);
    expect(numbers).toEqual(Array.from({ length: numbers.length }, (_, i) => i + 1));
  });

  it('documents the hooks directory', () => {
    expect(powerMd, 'POWER.md must document the hooks it ships').toMatch(/hooks\//);
  });
});
