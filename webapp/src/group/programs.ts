export type Division = 'Performance' | 'Development';

export interface Program {
  slug: string;
  name: string;
  division: Division;
  window: string;
  priceLabel: string;
  capacity: string;
  fit: string;
  work: string;
  specialization: string;
  format: string;
  options: string[];
  simulatedRegistration: boolean;
}

export const PROGRAMS: Program[] = [
  {
    slug: 'skill-speed',
    name: 'Skill + Speed',
    division: 'Performance',
    window: 'Dec 21 or 22–23',
    priceLabel: '$60 / $100',
    capacity: '10 per group',
    fit: 'Competitive players working on quick feet and control at speed.',
    work: 'Practice accelerating after a touch, changing direction, and getting the ball out of your feet before pressure arrives.',
    specialization: 'Speed work is paired with decisions on the ball.',
    format: 'One or two afternoons, 2–3 pm',
    options: ['Dec 21 · $60', 'Dec 22–23 · $100'],
    simulatedRegistration: true,
  },
  {
    slug: 'advanced-attacking',
    name: 'Advanced Attacking',
    division: 'Performance',
    window: 'Dec 21–23',
    priceLabel: '$175',
    capacity: '12 players',
    fit: 'Competitive players ready for opposed attacking work.',
    work: 'Work on timing runs behind defenders, combining near the box, and choosing when to pass or finish.',
    specialization: 'A scrimmage follows the training so players can try those decisions under pressure.',
    format: 'Three mornings. Training 10 am–noon, scrimmage noon–1 pm.',
    options: ['Dec 21–23 · $175'],
    simulatedRegistration: true,
  },
  {
    slug: 'striker-clinics',
    name: 'Striker Clinics',
    division: 'Performance',
    window: 'Holiday block',
    priceLabel: '$125 / $175',
    capacity: '9 with Ryan, if confirmed',
    fit: 'Forwards and attacking players seeking position-specific practice.',
    work: 'Work on movement across a defender, setting up the first touch, and finishing from different angles.',
    specialization: 'The work is organized around chances a striker sees in a match.',
    format: 'Proposed two- or three-day holiday block. Session length pending.',
    options: ['Two-day proposal · $125', 'Three-day proposal · $175'],
    simulatedRegistration: false,
  },
  {
    slug: 'private-training',
    name: 'Private & specialized training',
    division: 'Performance',
    window: 'By arrangement',
    priceLabel: 'Private · $60',
    capacity: '1 private player. Small-group cap pending.',
    fit: 'Players with a specific technical or positional goal.',
    work: 'Target the player’s individual priorities, such as receiving under pressure or striking on the move.',
    specialization: 'The session is shaped around one player or a small group with a shared need.',
    format: 'One-on-one or specialized small group. Duration and dates by arrangement.',
    options: ['Private · $60', 'Small group · Price by inquiry'],
    simulatedRegistration: false,
  },
  {
    slug: 'futsal',
    name: 'Futsal',
    division: 'Development',
    window: 'Winter block',
    priceLabel: '$250 / block',
    capacity: 'Capacity varies by group',
    fit: 'Players building confidence and speed of play in tight spaces.',
    work: 'Practice receiving, supporting the ball and finding an exit when space closes.',
    specialization: 'The smaller format gives players repeated touches and decisions under pressure.',
    format: 'Winter block in the Jacksonville Beaches area. Length and group times by inquiry.',
    options: ['Winter block · $250'],
    simulatedRegistration: false,
  },
  {
    slug: 'camps-development',
    name: 'Camps & competitive development',
    division: 'Development',
    window: 'Future dates',
    priceLabel: 'Price pending',
    capacity: 'Capacity pending',
    fit: 'Players looking for structured training through seasonal camps or future competitive development.',
    work: 'Potential areas include individual technique, 1v1 play and decisions in small-sided games.',
    specialization: 'The training focus will be published for each format once confirmed.',
    format: 'Seasonal camps and future competitive formats. Duration pending.',
    options: ['Seasonal camps', 'Competitive development'],
    simulatedRegistration: false,
  },
];

export function programPath(slug: string): string {
  return `/programs/${slug}`;
}

export function getProgram(slug: string | undefined): Program | undefined {
  if (!slug) return undefined;
  return PROGRAMS.find((program) => program.slug === slug);
}

export function programsIn(division: Division): Program[] {
  return PROGRAMS.filter((program) => program.division === division);
}

export function registrationStatus(program: Program): string {
  return program.simulatedRegistration
    ? 'Simulated registration available. Dates, venue and real availability pending confirmation.'
    : 'Inquiry only. Availability and scheduling pending confirmation.';
}
