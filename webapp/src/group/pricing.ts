export const PLAYER_USD = 2000;
export const ACCOMPANYING_USD = 500;

export interface HouseholdEstimate {
  ok: true;
  total: number;
  formatted: string;
}

export interface HouseholdRejection {
  ok: false;
  message: string;
}

export type EstimateResult = HouseholdEstimate | HouseholdRejection;

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

function isWhole(value: number, min: number): boolean {
  return Number.isSafeInteger(value) && value >= min;
}

export function estimateHousehold(children: number, guardians: number, relatives: number): EstimateResult {
  if (!isWhole(guardians, 1)) {
    return { ok: false, message: 'Include at least one adult guardian.' };
  }
  if (!isWhole(children, 1) || !isWhole(relatives, 0)) {
    return { ok: false, message: 'Enter valid whole household counts.' };
  }
  if (guardians < children) {
    return { ok: false, message: 'Include at least one adult guardian per player.' };
  }
  const total = children * PLAYER_USD + (guardians + relatives) * ACCOMPANYING_USD;
  if (!Number.isSafeInteger(total)) {
    return { ok: false, message: 'Enter valid whole household counts.' };
  }
  return { ok: true, total, formatted: usd.format(total) };
}
