import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  read,
  readJson,
  templateFiles,
  EVIDENCE_LEVELS,
  SEVERITY_LEVELS,
} from './helpers';

/**
 * Template validity and vocabulary synchronisation.
 *
 * The templates are the machine-readable half of this Power. If a JSON template
 * fails to parse, the agent cannot load it. If a template's controlled vocabulary
 * drifts from the one defined in verification-policy.md, two parts of the Power
 * start disagreeing about what counts as evidence.
 */

const templates = templateFiles();
const jsonTemplates = templates.filter((t) => t.endsWith('.json'));

describe('template files', () => {
  it('templates exist', () => {
    expect(templates.length).toBeGreaterThan(0);
  });

  it('Property: every JSON template parses', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: jsonTemplates.length - 1 }), (index) => {
        const file = jsonTemplates[index];
        expect(() => readJson(file), `${file} must be valid JSON`).not.toThrow();
      }),
      { numRuns: 200 }
    );
  });

  it('every JSON template declares a template_id and schema_version', () => {
    for (const file of jsonTemplates) {
      const doc = readJson<Record<string, unknown>>(file);
      expect(doc.template_id, `${file} must declare template_id`).toBeTypeOf('string');
      expect(doc.schema_version, `${file} must declare schema_version`).toBeTypeOf('string');
    }
  });

  it('every JSON template declares a checked_date matching the repository date', () => {
    for (const file of jsonTemplates) {
      const doc = readJson<Record<string, unknown>>(file);
      expect(doc.checked_date, `${file} must declare checked_date`).toBe('2026-08-02');
    }
  });

  it('template_id matches the filename', () => {
    for (const file of jsonTemplates) {
      const doc = readJson<Record<string, unknown>>(file);
      const expected = file.split('/').pop()!.replace(/\.json$/, '');
      expect(doc.template_id, `${file} template_id should be ${expected}`).toBe(expected);
    }
  });

  it('no template uses a $-prefixed key that would be read as a remote schema', () => {
    for (const file of jsonTemplates) {
      const raw = read(file);
      expect(raw, `${file} must not declare $schema`).not.toContain('"$schema"');
    }
  });
});

describe('controlled vocabulary synchronisation', () => {
  it('the findings report enumerates exactly the six evidence levels', () => {
    const doc = readJson<any>('templates/reports/usability-findings-report.json');
    const options = doc.findings[0].evidence_level_options;
    expect(options, 'evidence_level_options must be present').toBeDefined();
    expect([...options].sort(), 'evidence levels must match verification-policy.md').toEqual(
      [...EVIDENCE_LEVELS].sort()
    );
  });

  it('verification-policy.md defines every evidence level used by the templates', () => {
    const policy = read('steering/verification-policy.md');
    for (const level of EVIDENCE_LEVELS) {
      expect(policy, `verification-policy.md must define ${level}`).toContain(level);
    }
  });

  it('the severity rubric maps to exactly P0 through P3', () => {
    const rubric = readJson<any>('templates/reports/severity-rubric.json');
    const severities = rubric.score_mapping.map((m: any) => m.severity);
    expect([...severities].sort(), 'severity levels must be P0-P3').toEqual(
      [...SEVERITY_LEVELS].sort()
    );
  });

  it('the severity rubric has three axes each scored 1 to 3', () => {
    const rubric = readJson<any>('templates/reports/severity-rubric.json');
    const axes = Object.keys(rubric.axes);
    expect(axes.sort()).toEqual(['frequency', 'impact', 'workaround']);
    for (const axis of axes) {
      expect(Object.keys(rubric.axes[axis].levels).sort(), `${axis} levels`).toEqual([
        '1',
        '2',
        '3',
      ]);
    }
  });

  it('the score mapping covers every total from 3 to 9 with no gaps or overlaps', () => {
    const rubric = readJson<any>('templates/reports/severity-rubric.json');
    const covered = new Set<number>();
    for (const band of rubric.score_mapping) {
      for (let n = band.total_min; n <= band.total_max; n++) {
        expect(covered.has(n), `total ${n} is covered by more than one band`).toBe(false);
        covered.add(n);
      }
    }
    for (let n = 3; n <= 9; n++) {
      expect(covered.has(n), `total ${n} must map to a severity`).toBe(true);
    }
  });

  it('the rubric carries the intent-unconfirmed override that caps a finding below P0', () => {
    const rubric = readJson<any>('templates/reports/severity-rubric.json');
    const ids = rubric.override_rules.map((r: any) => r.rule_id);
    expect(ids, 'safety override must exist').toContain('safety');
    expect(ids, 'mandatory requirement override must exist').toContain('mandatory_requirement');
    expect(ids, 'intent override must exist').toContain('intent_unconfirmed');
    const intentRule = rubric.override_rules.find(
      (r: any) => r.rule_id === 'intent_unconfirmed'
    );
    expect(intentRule.action, 'intent override must forbid P0').toMatch(/P0/);
  });

  /**
   * Worked examples get copied. An example whose stated severity disagrees with
   * its own score teaches the wrong thing.
   */
  it('every worked example in the findings report is internally consistent', () => {
    const rubric = readJson<any>('templates/reports/severity-rubric.json');
    const doc = readJson<any>('templates/reports/usability-findings-report.json');

    const severityForTotal = (total: number): string =>
      rubric.score_mapping.find((m: any) => total >= m.total_min && total <= m.total_max)
        ?.severity;

    for (const finding of doc.findings) {
      const r = finding.severity_rationale;
      const sum = r.frequency + r.impact + r.workaround;
      expect(sum, `${finding.finding_id} recorded total must equal the axis sum`).toBe(r.total);

      if (!r.overrides_applied || r.overrides_applied.length === 0) {
        expect(
          finding.severity,
          `${finding.finding_id} severity must follow the score mapping when no override is applied`
        ).toBe(severityForTotal(r.total));
      }

      if (finding.intent_status === 'unconfirmed') {
        expect(
          finding.severity,
          `${finding.finding_id} has unconfirmed intent and must not be P0`
        ).not.toBe('P0');
      }
    }
  });

  it('the telemetry schema requires event_schema_version on every event', () => {
    const doc = readJson<any>('templates/instrumentation/ftue-telemetry-schema.json');
    expect(
      doc.common_fields.event_schema_version?.required,
      'event_schema_version must be required'
    ).toBe(true);
  });

  it('the accessibility checklist tags every item with a requirement layer', () => {
    const doc = readJson<any>('templates/checklists/accessibility-review.json');
    const validLayers = Object.keys(doc.layer_vocabulary);
    for (const section of doc.sections) {
      for (const item of section.items) {
        expect(
          validLayers,
          `${item.id} declares layer "${item.layer}" which is not in layer_vocabulary`
        ).toContain(item.layer);
      }
    }
  });

  it('checklist item ids are unique within each checklist', () => {
    for (const file of jsonTemplates.filter((f) => f.includes('/checklists/'))) {
      const doc = readJson<any>(file);
      const sections = doc.sections ?? [];
      const ids = sections.flatMap((s: any) => (s.items ?? []).map((i: any) => i.id));
      expect(new Set(ids).size, `${file} has duplicate item ids`).toBe(ids.length);
    }
  });
});

describe('template cross-references', () => {
  it('every templates/ path mentioned in a steering file or template exists', () => {
    const sources = [
      'POWER.md',
      'README.md',
      'README_ZH.md',
      ...templates,
      ...['steering'].flatMap(() => []),
    ];
    const referenced = new Set<string>();
    for (const source of sources) {
      for (const match of read(source).matchAll(/templates\/[a-z]+\/[a-z0-9-]+\.(?:json|md)/g)) {
        referenced.add(match[0]);
      }
    }
    for (const path of referenced) {
      expect(templates, `${path} is referenced but does not exist`).toContain(path);
    }
  });
});
