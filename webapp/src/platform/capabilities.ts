export const CAPABILITIES = {
  familyAccounts: 'inactive',
  payments: 'inactive',
  coachManagement: 'inactive',
  financialReporting: 'inactive',
} as const;

export type DataDomain = 'predictor-archive' | 'commercial-family' | 'charity';

export interface FamilyAccountRecord {
  id: string;
  domain: 'commercial-family';
}

export interface PaymentIntent {
  id: string;
  domain: 'commercial-family';
  amountUsd: number;
}

export interface CoachAssignment {
  id: string;
  programSlug: string;
  domain: 'commercial-family';
}

export interface FinancialReport {
  id: string;
  domain: 'commercial-family' | 'charity';
}

export const familyAccounts = {
  status: CAPABILITIES.familyAccounts,
  create(): FamilyAccountRecord {
    throw new Error('Family accounts are not activated. Commercial family data stays out of the predictor database.');
  },
};

export const payments = {
  status: CAPABILITIES.payments,
  charge(): PaymentIntent {
    throw new Error('Payments are not activated. Staging does not take cards or deposits.');
  },
};

export const coachManagement = {
  status: CAPABILITIES.coachManagement,
  assign(): CoachAssignment {
    throw new Error('Coach management is not activated.');
  },
};

export const financialReporting = {
  status: CAPABILITIES.financialReporting,
  build(domain: FinancialReport['domain']): FinancialReport {
    void domain;
    throw new Error('Financial reporting is not activated. Charity and commercial books stay separate.');
  },
};

export function assertStagingPaymentsInactive(): void {
  const paymentsStatus: string = CAPABILITIES.payments;
  if (paymentsStatus !== 'inactive') {
    throw new Error('Payments must stay inactive on this staging branch.');
  }
}
