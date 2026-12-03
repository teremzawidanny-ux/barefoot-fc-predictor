import { expect, test } from 'bun:test';
import { estimateHousehold } from './pricing';

test('one child and one guardian estimate to $2,500', () => {
  const result = estimateHousehold(1, 1, 0);
  expect(result.ok).toBe(true);
  if (result.ok) {
    expect(result.total).toBe(2500);
    expect(result.formatted).toBe('$2,500');
  }
});

test('adding a relative estimates to $3,000', () => {
  const result = estimateHousehold(1, 1, 1);
  expect(result.ok).toBe(true);
  if (result.ok) expect(result.total).toBe(3000);
});

test('two players need two guardians and with one sibling estimate to $5,500', () => {
  expect(estimateHousehold(2, 1, 1)).toEqual({
    ok: false,
    message: 'Include at least one adult guardian per player.',
  });
  const result = estimateHousehold(2, 2, 1);
  expect(result.ok).toBe(true);
  if (result.ok) expect(result.total).toBe(5500);
});

test('a household without a guardian gets a validation message and no estimate', () => {
  for (const guardians of [0, Number.NaN, 1.5, -1]) {
    const result = estimateHousehold(1, guardians, 0);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.message).toBe('Include at least one adult guardian.');
  }
});

test('zero, blank and decimal child or relative counts are rejected', () => {
  const cases: Array<[number, number, number]> = [
    [0, 1, 0],
    [Number.NaN, 1, 0],
    [1.5, 1, 0],
    [1, 1, Number.NaN],
    [1, 1, 0.5],
    [1, 1, -1],
  ];
  for (const [children, guardians, relatives] of cases) {
    const result = estimateHousehold(children, guardians, relatives);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.message).toBe('Enter valid whole household counts.');
  }
});
