import { describe, expect, it } from 'vitest';
import { run, SUGGESTED } from '../src/lib/terminal';

describe('terminal', () => {
  it('answers every suggested command', () => {
    for (const c of SUGGESTED) {
      const r = run(c);
      if (c === 'clear') expect(r.clear).toBe(true);
      else expect(r.lines.length).toBeGreaterThan(1);
    }
  });

  it('is case and whitespace tolerant', () => {
    expect(run('  WhoAmI ').lines[1].text).toContain('Shidmer');
    expect(run('sudo   hire-shidmer').lines.some((l) => l.text.includes('access granted'))).toBe(
      true,
    );
  });

  it('echoes the command with the prompt', () => {
    expect(run('help').lines[0]).toEqual({ text: 'visitor@shidmer:~$ help', tone: 'echo' });
  });

  it('reports unknown commands without crashing', () => {
    const r = run('rm -rf /');
    expect(r.lines.at(-1)?.tone).toBe('err');
  });

  it('ignores empty input', () => {
    expect(run('   ').lines).toEqual([]);
  });

  it('asks the page to download the CV', () => {
    expect(run('cv').action).toBe('download-cv');
  });

  it('truncates very long unknown input in the error', () => {
    const r = run('x'.repeat(500));
    expect(r.lines.at(-1)!.text.length).toBeLessThan(80);
  });
});
