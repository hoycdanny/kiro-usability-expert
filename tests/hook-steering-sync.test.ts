import { describe, it, expect } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';
import { read, readJson, repoRoot, steeringFiles } from './helpers';

/**
 * Hook and steering synchronisation.
 *
 * The hooks inject a routing table into context on every prompt. If that table
 * lists a steering file that no longer exists, the agent is sent looking for
 * nothing; if it omits one that does exist, that domain is never routed to. The
 * hook prompt is a duplicated copy of routing information, which is exactly the
 * kind of duplication that goes stale, so it is checked against the filesystem.
 */

const hookDir = path.join(repoRoot, 'hooks');
const hookFiles = fs.existsSync(hookDir) ? fs.readdirSync(hookDir).sort() : [];

function hookPrompts(): { file: string; prompt: string }[] {
  const out: { file: string; prompt: string }[] = [];
  for (const file of hookFiles) {
    const doc = readJson<any>(`hooks/${file}`);
    if (Array.isArray(doc.hooks)) {
      for (const hook of doc.hooks) {
        if (hook.action?.prompt) out.push({ file, prompt: hook.action.prompt });
      }
    }
    if (doc.then?.prompt) out.push({ file, prompt: doc.then.prompt });
  }
  return out;
}

describe('hooks', () => {
  it('the hooks directory exists and contains both hook formats', () => {
    expect(hookFiles.length, 'hooks/ must contain hook files').toBeGreaterThan(0);
    expect(
      hookFiles.some((f) => f.endsWith('.kiro.hook')),
      'a .kiro.hook file must exist'
    ).toBe(true);
    expect(hookFiles.some((f) => f.endsWith('.json')), 'a .json hook file must exist').toBe(true);
  });

  it('every hook file is valid JSON', () => {
    for (const file of hookFiles) {
      expect(() => readJson(`hooks/${file}`), `hooks/${file} must be valid JSON`).not.toThrow();
    }
  });

  it('the v1 hook uses UserPromptSubmit with an agent action', () => {
    const doc = readJson<any>('hooks/usability-expert-guidance.json');
    expect(doc.version).toBe('v1');
    expect(doc.hooks).toHaveLength(1);
    expect(doc.hooks[0].trigger).toBe('UserPromptSubmit');
    expect(doc.hooks[0].action.type).toBe('agent');
    expect(doc.hooks[0].action.prompt.length).toBeGreaterThan(500);
  });

  it('the legacy hook uses promptSubmit with askAgent', () => {
    const doc = readJson<any>('hooks/pre-usability-tool.kiro.hook');
    expect(doc.when.type).toBe('promptSubmit');
    expect(doc.then.type).toBe('askAgent');
  });

  it('at least one hook prompt is present', () => {
    expect(hookPrompts().length).toBeGreaterThan(0);
  });
});

describe('hook routing table matches the filesystem', () => {
  const prompts = hookPrompts();
  const files = steeringFiles();

  it('every steering file appears in every hook routing table', () => {
    for (const { file, prompt } of prompts) {
      for (const steering of files) {
        expect(prompt, `hooks/${file} routing must list ${steering}`).toContain(steering);
      }
    }
  });

  it('every steering file named in a hook exists on disk', () => {
    for (const { file, prompt } of prompts) {
      const referenced = new Set(
        [...prompt.matchAll(/([a-z0-9-]+\.md)/g)].map((m) => m[1])
      );
      for (const name of referenced) {
        expect(files, `hooks/${file} references ${name} which does not exist`).toContain(name);
      }
    }
  });

  it('every hook directs the agent to the entry steering file first', () => {
    for (const { file, prompt } of prompts) {
      expect(prompt, `hooks/${file} must point to the entry file`).toContain(
        'steering/usability-general.md'
      );
    }
  });

  it('every hook carries the cannot-play boundary', () => {
    for (const { file, prompt } of prompts) {
      expect(prompt, `hooks/${file} must state the cannot-play boundary`).toMatch(
        /AN AI CANNOT PLAY THE GAME/
      );
    }
  });

  it('every hook carries the evidence level vocabulary', () => {
    for (const { file, prompt } of prompts) {
      for (const level of ['direct_observation', 'artifact_inspection', 'inference']) {
        expect(prompt, `hooks/${file} must name ${level}`).toContain(level);
      }
    }
  });

  it('every hook carries the confidence level vocabulary', () => {
    for (const { file, prompt } of prompts) {
      for (const level of ['HIGH', 'MEDIUM', 'UNVERIFIED']) {
        expect(prompt, `hooks/${file} must name ${level}`).toContain(level);
      }
    }
  });

  it('every hook forbids promising commercial outcomes', () => {
    for (const { file, prompt } of prompts) {
      expect(prompt, `hooks/${file} must forbid commercial promises`).toMatch(/retention/i);
    }
  });

  it('the two hook formats carry the same prompt', () => {
    const legacy = readJson<any>('hooks/pre-usability-tool.kiro.hook').then.prompt;
    const v1 = readJson<any>('hooks/usability-expert-guidance.json').hooks[0].action.prompt;
    expect(legacy, 'the two hook formats must not drift apart').toBe(v1);
  });
});

describe('hook claims match the steering content', () => {
  it('the tutorial-complexity claim in the hook is backed by the steering file', () => {
    const prompt = hookPrompts()[0].prompt;
    expect(prompt).toMatch(/Andersen/);
    const steering = read('steering/onboarding-evaluation.md');
    expect(steering, 'onboarding-evaluation.md must cite Andersen et al.').toMatch(/Andersen/);
    expect(steering, 'the +29% figure must be documented').toContain('29%');
  });

  it('the per-segment sample size claim is backed by the steering file', () => {
    const steering = read('steering/playtest-protocol.md');
    expect(steering, 'playtest-protocol.md must qualify the five-user figure').toMatch(
      /每個分群 5 人/
    );
  });

  it('the NDA boundary in the hook is backed by the steering file', () => {
    const prompt = hookPrompts()[0].prompt;
    expect(prompt).toMatch(/NDA-protected/);
    const steering = read('steering/platform-requirements.md');
    expect(steering, 'platform-requirements.md must state the NDA boundary').toMatch(/NDA/);
  });
});
