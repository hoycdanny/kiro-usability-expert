import * as fs from 'fs';
import * as path from 'path';

export const repoRoot = path.resolve(__dirname, '..');

export function read(relativePath: string): string {
  return fs.readFileSync(path.join(repoRoot, relativePath), 'utf-8').replace(/\r\n/g, '\n');
}

export function exists(relativePath: string): boolean {
  return fs.existsSync(path.join(repoRoot, relativePath));
}

export function readJson<T = unknown>(relativePath: string): T {
  return JSON.parse(read(relativePath)) as T;
}

/** Steering filenames, derived from the repository so counts cannot go stale. */
export function steeringFiles(): string[] {
  return fs
    .readdirSync(path.join(repoRoot, 'steering'))
    .filter((f) => f.endsWith('.md'))
    .sort();
}

/** Template paths relative to the repo root, e.g. templates/reports/severity-rubric.json */
export function templateFiles(): string[] {
  const base = path.join(repoRoot, 'templates');
  const out: string[] = [];
  for (const dir of fs.readdirSync(base)) {
    const dirPath = path.join(base, dir);
    if (!fs.statSync(dirPath).isDirectory()) continue;
    for (const file of fs.readdirSync(dirPath)) {
      out.push(`templates/${dir}/${file}`);
    }
  }
  return out.sort();
}

export const EXPECTED_READMES = [
  { file: 'README.md', label: 'English' },
  { file: 'README_ZH.md', label: '繁體中文' },
  { file: 'README_CN.md', label: '简体中文' },
  { file: 'README_JP.md', label: '日本語' },
  { file: 'README_KR.md', label: '한국어' },
] as const;

/** The controlled vocabulary for evidence strength, defined in verification-policy.md. */
export const EVIDENCE_LEVELS = [
  'direct_observation',
  'instrumented',
  'self_report',
  'artifact_inspection',
  'inference',
  'assumption',
] as const;

export const CONFIDENCE_LEVELS = ['HIGH', 'MEDIUM', 'UNVERIFIED'] as const;

export const SEVERITY_LEVELS = ['P0', 'P1', 'P2', 'P3'] as const;
