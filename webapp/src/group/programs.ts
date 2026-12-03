export type Division = 'Performance' | 'Development';

export interface Program {
  slug: string;
  name: string;
  division: Division;
  window: string;
  venue?: string;
  schoolCalendar?: string;
  priceLabel: string;
  capacity: string;
  fit: string;
  work: string;
  specialization: string;
  format: string;
  options: string[];
  schedule?: { label: string; detail: string }[];
  scheduleNote?: string;

}

const HOLIDAY_DATES = 'December 21–23, 2026';
const HOLIDAY_LOCATION = 'Jacksonville, FL';

export const HOLIDAY_PROGRAM_SLUGS = ['advanced-attacking', 'skill-speed', 'striker-clinics'];

const SUNSHINE_PARK = 'Sunshine Park, Jacksonville Beach';
const SPRING_BREAK_STRIKER_SLOTS = [
  { label: 'Midday group', detail: '11:30 am–2 pm daily' },
  { label: 'Afternoon group', detail: '2:15–4:45 pm daily' },
  { label: 'Evening group', detail: '5–7:30 pm daily' },
];

const DUVAL_SPRING_BREAK = 'March 15–19, 2027';
const DUVAL_CALENDAR_URL = 'https://www.duvalschools.org/page/calendar2627';

export const PROGRAMS: Program[] = [
  {
    slug: 'skill-speed',
    name: 'Holiday Skill + Speed',
    division: 'Performance',
    window: 'Dec 21 or Dec 22–23, 2026',
    venue: HOLIDAY_LOCATION,
    priceLabel: '$60 / $100',
    capacity: '10 per group',
    fit: 'Competitive players working on quick feet and control at speed.',
    work: 'Practice accelerating after a touch, changing direction, and getting the ball out of your feet before pressure arrives.',
    specialization: 'Speed work is paired with decisions on the ball.',
    format: 'Choose Monday as a single session or Tuesday and Wednesday as a two-day clinic.',
    schedule: [
      { label: 'Mon, Dec 21', detail: '2–3 pm' },
      { label: 'Tue–Wed, Dec 22–23', detail: '2–3 pm both days' },
    ],
    options: ['Dec 21 · $60', 'Dec 22–23 · $100'],

  },
  {
    slug: 'advanced-attacking',
    name: 'Advanced Attacking',
    division: 'Performance',
    window: HOLIDAY_DATES,
    venue: HOLIDAY_LOCATION,
    priceLabel: '$175',
    capacity: '12 players',
    fit: 'Competitive players ready for opposed attacking work.',
    work: 'Work on timing runs behind defenders, combining near the box, and choosing when to pass or finish.',
    specialization: 'A scrimmage follows the training so players can try those decisions under pressure.',
    format: 'A three-day clinic with a coached session and a daily scrimmage.',
    schedule: [
      { label: 'Training', detail: '10 am–noon daily' },
      { label: 'Scrimmage', detail: 'Noon–1 pm daily' },
    ],
    options: ['Dec 21–23 · $175'],

  },
  {
    slug: 'striker-clinics',
    name: 'Holiday Striker Clinics',
    division: 'Performance',
    window: HOLIDAY_DATES,
    venue: HOLIDAY_LOCATION,
    priceLabel: '$125 / $175',
    capacity: 'Up to 9 players',
    fit: 'Forwards and attacking players seeking position-specific practice.',
    work: 'Work on movement across a defender, setting up the first touch, and finishing from different angles.',
    specialization: 'The work is organized around chances a striker sees in a match.',
    format: 'Choose two or three afternoons during the holiday clinic block.',
    schedule: [{ label: 'Dec 21–23', detail: '3–5:30 pm daily' }],
    scheduleNote: 'The two-day format’s specific dates are to be confirmed.',
    options: ['Two-day clinic · $125', 'Three-day clinic · $175'],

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

  },
  {
    slug: 'futsal',
    name: 'Futsal',
    division: 'Development',
    window: 'Winter block',
    venue: 'Jarboe Park, Neptune Beach',
    priceLabel: '$250 / block',
    capacity: 'Capacity varies by group',
    fit: 'Players building confidence and speed of play in tight spaces.',
    work: 'Practice receiving, supporting the ball and finding an exit when space closes.',
    specialization: 'The smaller format gives players repeated touches and decisions under pressure.',
    format: 'Winter futsal at Jarboe Park in Neptune Beach. Group times vary.',
    options: ['Winter block · $250'],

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

  },
  {
    slug: 'summer-with-coach-danny',
    name: 'Summer with Coach Danny',
    division: 'Development',
    window: 'May 31–June 25, 2027',
    venue: SUNSHINE_PARK,
    priceLabel: '$250 / block (planned)',
    capacity: '10 per group (planned)',
    fit: 'Players who want regular touches and competitive games over the summer.',
    work: 'Build ball control, 1v1 confidence and decision-making through four weeks of summer training.',
    specialization: 'Players can choose from four training options.',
    format: 'Training runs May 31–June 25. June 28–30 is reserved for make-up sessions.',
    options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
    scheduleNote: 'Group times and option details will be announced.',

  },
  {
    slug: 'sunshine-group',
    name: 'Sunshine Group',
    division: 'Development',
    window: 'Tue, Wed & Fri · 5–6 pm',
    venue: SUNSHINE_PARK,
    priceLabel: '$150 / month',
    capacity: 'Group size to come',
    fit: 'Players looking for regular training in Jacksonville Beach.',
    work: 'Work on first touch, ball control and decisions under pressure in a consistent group.',
    specialization: 'Train three evenings a week with the same group.',
    format: 'Tuesdays, Wednesdays and Fridays from 5–6 pm at Sunshine Park.',
    options: ['Monthly Sunshine Group · $150'],
    scheduleNote: 'The Sunshine Group pauses in May, June, July and November, and during Duval spring break (March 15–19, 2027).',

  },
  {
    slug: 'saturday-skill-speed',
    name: 'Saturday Skill + Speed',
    division: 'Performance',
    window: 'First & third Saturdays',
    venue: SUNSHINE_PARK,
    priceLabel: '$60 (planned)',
    capacity: 'Group size to come',
    fit: 'Players looking to accelerate, change direction and stay in control of the ball at speed.',
    work: 'Pair quick feet and sharp changes of direction with receiving and dribbling at pace.',
    specialization: 'Speed drills lead into decisions with the ball.',
    format: 'Two hours per clinic on the first and third Saturdays of each month.',
    options: ['First Saturday', 'Third Saturday'],
    schedule: [
      { label: 'First Saturday', detail: '9–11 am' },
      { label: 'Third Saturday', detail: '9–11 am' },
    ],
    scheduleNote: 'Proposed Eastern times. First clinic date to come.',

  },
  {
    slug: 'monthly-striker-clinic',
    name: 'Monthly Striker Clinic',
    division: 'Performance',
    window: 'First weekend of each month',
    venue: SUNSHINE_PARK,
    priceLabel: 'Pricing to come',
    capacity: 'Group size to come',
    fit: 'Forwards and attacking players who want more repetitions in front of goal.',
    work: 'Practice creating separation, timing runs and finishing quickly under pressure.',
    specialization: 'Sessions use match situations that put the striker in position to finish.',
    format: 'A two-day clinic on the first weekend of each month, with 2½ hours of training each day.',
    options: ['First-weekend clinic'],
    schedule: [
      { label: 'First-weekend Saturday', detail: '11:30 am–2 pm' },
      { label: 'First-weekend Sunday', detail: '11:30 am–2 pm' },
    ],
    scheduleNote: 'Proposed Eastern times. First clinic date to come.',

  },
  {
    slug: 'spring-break-striker-clinics',
    name: 'Spring Break Striker Clinics',
    division: 'Performance',
    window: 'March 15–21, 2027',
    venue: SUNSHINE_PARK,
    schoolCalendar: DUVAL_CALENDAR_URL,
    priceLabel: 'Planned: $125 / 2 days · $175 / 3 days',
    capacity: 'Group size to come',
    fit: 'Forwards and attacking players who want focused work throughout Duval spring break.',
    work: 'Get repeated chances to receive, create a shooting window and finish under pressure.',
    specialization: 'The Monday–Wednesday block focuses on movement and finishing. The Thursday–Friday block adds first touch and finishing under pressure.',
    format: 'Choose from three daily training times during Duval spring break (March 15–19), or choose one of two weekend clinics on March 20–21. Each group trains for 2½ hours a day.',
    options: [
      'March 15–17 · 3 days · Afternoon group',
      'March 18–19 · 2 days · Afternoon group',
      'March 15–17 · 3 days · Midday group',
      'March 18–19 · 2 days · Midday group',
      'March 15–17 · 3 days · Evening group',
      'March 18–19 · 2 days · Evening group',
      'March 20–21 · 2 days · Weekend midday group',
      'March 20–21 · 2 days · Weekend afternoon group',
    ],
    schedule: [
      ...SPRING_BREAK_STRIKER_SLOTS,
      { label: 'Weekend midday group · March 20–21', detail: '11:30 am–2 pm both days' },
      { label: 'Weekend afternoon group · March 20–21', detail: '2:15–4:45 pm both days' },
    ],
    scheduleNote: 'Proposed Eastern times.',

  },
  {
    slug: 'spring-break-tryout-prep',
    name: 'Spring Break Advanced Tryout Prep Camp',
    division: 'Performance',
    window: DUVAL_SPRING_BREAK,
    venue: SUNSHINE_PARK,
    schoolCalendar: DUVAL_CALENDAR_URL,
    priceLabel: '$300',
    capacity: '12 players',
    fit: 'Competitive players preparing for club tryouts.',
    work: 'Practice receiving under pressure, defending and attacking in 1v1s, and making quick decisions in small-sided games.',
    specialization: 'The group is capped at 12 players so each player gets repeated reps and coaching feedback.',
    format: 'A five-morning camp during Duval spring break.',
    options: ['March 15–19 · Five-day camp'],
    schedule: [{ label: 'Monday–Friday', detail: '8–11 am daily' }],
    scheduleNote: 'Proposed Eastern times.',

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
