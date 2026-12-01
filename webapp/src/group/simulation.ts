import { assertStagingPaymentsInactive } from '@/platform/capabilities';

export type SimulationKind = 'registration' | 'inquiry' | 'travel-inquiry';

export interface SimulationCopy {
  title: string;
  confirm: string;
  receiptTitle: string;
  receipt: string;
  note: string;
}

export interface SimulationReceipt {
  kind: SimulationKind;
  reference: string;
  optionLabel: string;
  statement: string;
  persisted: false;
  paymentTaken: false;
}

const COPY: Record<SimulationKind, SimulationCopy> = {
  registration: {
    title: 'Review sample registration',
    confirm: 'Confirm simulation',
    receiptTitle: 'Sample registration receipt',
    receipt: 'Simulation complete. No spot was reserved and no payment was taken.',
    note: 'Use the sample household. This preview collects no contact or card details.',
  },
  inquiry: {
    title: 'Review sample inquiry',
    confirm: 'Simulate inquiry',
    receiptTitle: 'Sample inquiry receipt',
    receipt: 'Simulation complete. No inquiry was sent.',
    note: 'Use the sample household. This preview collects no contact or card details.',
  },
  'travel-inquiry': {
    title: 'Review sample planning inquiry',
    confirm: 'Simulate inquiry',
    receiptTitle: 'Sample planning receipt',
    receipt: 'Simulation complete. No travel was reserved, no payment was taken, and no family details were stored.',
    note: 'Binding registration is not open. This preview collects no contact or card details. International airfare stays separate.',
  },
};

export function simulationCopy(kind: SimulationKind): SimulationCopy {
  return COPY[kind];
}

export function simulateStagingAction(kind: SimulationKind, optionLabel: string): SimulationReceipt {
  assertStagingPaymentsInactive();
  const stamp = Date.now().toString(36);
  return {
    kind,
    reference: `STAGING-${stamp}`,
    optionLabel,
    statement: COPY[kind].receipt,
    persisted: false,
    paymentTaken: false,
  };
}
