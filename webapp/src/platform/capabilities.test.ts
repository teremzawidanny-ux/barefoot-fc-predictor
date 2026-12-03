import { expect, test } from 'bun:test';
import { CAPABILITIES, familyAccounts, financialReporting, payments } from './capabilities';

test('later commercial systems stay inactive', () => {
  expect(CAPABILITIES.payments).toBe('inactive');
  expect(CAPABILITIES.familyAccounts).toBe('inactive');
  expect(CAPABILITIES.coachManagement).toBe('inactive');
  expect(CAPABILITIES.financialReporting).toBe('inactive');
  expect(() => payments.charge()).toThrow();
  expect(() => familyAccounts.create()).toThrow();
  expect(() => financialReporting.build('charity')).toThrow();
  expect(() => financialReporting.build('commercial-family')).toThrow();
});
