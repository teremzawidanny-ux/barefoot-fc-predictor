export interface ItineraryDay {
  when: string;
  place: string;
  detail: string;
}

export interface ProposedPlace {
  name: string;
  note: string;
}

export const COLOMBIA_WINDOW = 'March 11–18, 2028';

export const ITINERARY: ItineraryDay[] = [
  {
    when: 'Mar 11',
    place: 'Cartagena',
    detail:
      'Proposed arrival and orientation with guardians. No training is confirmed for the arrival day. Each family arranges its own international airfare.',
  },
  {
    when: 'Mar 12',
    place: 'Cartagena',
    detail:
      'Proposed local training, mixed small-sided games, and an age-appropriate fixture. Open time in Cartagena with family. The opponent, field, and session times are not confirmed.',
  },
  {
    when: 'Mar 13',
    place: 'Tierra Bomba and the Rosario Islands',
    detail:
      'A proposed day on the water: Tierra Bomba and a yacht excursion toward the Rosario Islands. The boat, landing points, and timing are unconfirmed. This is not a booked excursion.',
  },
  {
    when: 'Mar 14',
    place: 'Domestic transfer',
    detail:
      'Proposed domestic flight and ground transfer toward the Medellín region, with time for luggage and player recovery. The airline and airports are not confirmed.',
  },
  {
    when: 'Mar 15',
    place: 'Bello',
    detail:
      'Bello is the proposed training base in the Medellín region. Position-specific work with local coaches happens only if a partner is confirmed. Nothing on this day is contracted.',
  },
  {
    when: 'Mar 16',
    place: 'Medellín and Comuna 13',
    detail:
      'A proposed fixture in Medellín and a guardian-supervised cultural visit to Comuna 13. The visit is optional in the plan and is not confirmed. A family can decline it.',
  },
  {
    when: 'Mar 17',
    place: 'Tres Cruces and the parent Chiva',
    detail:
      'A proposed trip toward Tres Cruces. In the evening, a proposed Chiva for accompanying parents and adult relatives. The Chiva is not a player session, and it is not confirmed. Player supervision during that evening still has to be arranged.',
  },
  {
    when: 'Mar 18',
    place: 'Departure',
    detail:
      'Plan international travel around the departure airport once it is published. Transfers that day are proposed only.',
  },
];

export const PROPOSED_PLACES: ProposedPlace[] = [
  { name: 'Cartagena', note: 'Arrival, training, and time in the city. Proposed.' },
  { name: 'Tierra Bomba', note: 'Island time near Cartagena. Operator unconfirmed.' },
  { name: 'Rosario Islands', note: 'Yacht excursion. Not booked.' },
  { name: 'Medellín', note: 'Proposed fixture and family time.' },
  { name: 'Bello', note: 'Proposed training base, if a partner is confirmed.' },
  { name: 'Comuna 13', note: 'Guardian-supervised cultural visit. Optional and unconfirmed.' },
  { name: 'Tres Cruces', note: 'Proposed outing. Route not confirmed.' },
  { name: 'Parent Chiva', note: 'Evening for accompanying adults, not a player session.' },
];
