import { expect, test } from 'bun:test';
import { PROGRAMS, programPath } from './programs';

test('program urls stay stable', () => {
  expect(PROGRAMS.map((program) => program.slug)).toEqual([
    'skill-speed',
    'advanced-attacking',
    'striker-clinics',
    'private-training',
    'futsal',
    'camps-development',
  ]);
  expect(new Set(PROGRAMS.map((program) => programPath(program.slug))).size).toBe(PROGRAMS.length);
});
