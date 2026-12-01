import { expect, test } from 'bun:test';
import { shouldUseLivePredictor } from './predictorMode';

test('staging stays on the fixture unless live mode and a backend URL are both set', () => {
  expect(shouldUseLivePredictor(undefined, undefined)).toBe(false);
  expect(shouldUseLivePredictor('false', 'https://example.test')).toBe(false);
  expect(shouldUseLivePredictor('true', '')).toBe(false);
  expect(shouldUseLivePredictor('true', '   ')).toBe(false);
  expect(shouldUseLivePredictor('true', 'https://staging.example.test')).toBe(true);
});
