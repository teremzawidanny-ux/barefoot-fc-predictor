export interface ItineraryDay {
  when: string;
  place: string;
  detail: string;
}

export const COLOMBIA_WINDOW = 'March 11–18, 2028';

export const ITINERARY: ItineraryDay[] = [
  {
    when: 'Mar 11',
    place: 'Cartagena',
    detail: 'Arrive in Cartagena and meet the group for orientation.',
  },
  {
    when: 'Mar 12',
    place: 'Cartagena',
    detail: 'Morning training, a city tour and two local matches, followed by dinner and family time.',
  },
  {
    when: 'Mar 13',
    place: 'Tierra Bomba and the Rosario Islands',
    detail: 'A training session and scrimmage on Tierra Bomba, with a planned yacht outing to the Rosario Islands.',
  },
  {
    when: 'Mar 14',
    place: 'Cartagena to Medellín',
    detail: 'Morning practice in Cartagena, then fly to Medellín.',
  },
  {
    when: 'Mar 15',
    place: 'Medellín, Comuna 13 and Bello',
    detail: 'Morning training, a visit to Comuna 13 and local matches in Medellín and Bello.',
  },
  {
    when: 'Mar 16',
    place: 'Tres Cruces',
    detail: 'Morning hike and training at Tres Cruces, followed by two proposed matches.',
  },
  {
    when: 'Mar 17',
    place: 'Barrio Antioquia',
    detail: 'Morning training and a possible Barrio Antioquia league visit, subject to the local fixture schedule.',
  },
  {
    when: 'Mar 18',
    place: 'Departure',
    detail: 'Depart from Medellín on Saturday, with Sunday available at home before school resumes.',
  },
];
