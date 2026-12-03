import { Link } from 'react-router-dom';
import { AtlasArt, Hero, usePageTitle } from '@/components/group/Chrome';
import { HouseholdCalculator } from '@/components/group/HouseholdCalculator';
import { COLOMBIA_WINDOW, ITINERARY } from '@/group/colombia';

export function ColombiaPage() {
  usePageTitle('Colombia 2028');
  return (
    <>
      <Hero
        kicker="BAREFOOT GLOBAL · PROVISIONAL"
        title={<>Colombia <em>2028.</em></>}
        lede={`A proposed football and cultural experience for players and their families in Cartagena and the Medellín region. ${COLOMBIA_WINDOW} is a planning window.`}
        actions={(
          <>
            <a className="btn" href="#estimate">Estimate your household</a>
            <Link className="textlink" to="/global">Barefoot Global</Link>
          </>
        )}
        art={<AtlasArt />}
      />
      <section className="detail-layout">
        <div className="editorial">
          <h2>Proposed itinerary</h2>
          <p className="provisional">
            The itinerary is provisional. Local match schedules, outing times and suppliers are subject to confirmation.
          </p>
          {ITINERARY.map((day) => (
            <article className="itinerary" key={`${day.when}-${day.place}`}>
              <div className="chapter">{day.when}</div>
              <h3>{day.place}</h3>
              <p>{day.detail}</p>
            </article>
          ))}
        </div>
        <aside className="booking">
          <h2>Package planning</h2>
          <h3>Proposed inclusions</h3>
          <p>
            Training and matches, group lodging, the Cartagena-to-Medellín flight, ground transfers, villa meals, scheduled excursions and local security.
          </p>
          <h3>Family-arranged expenses</h3>
          <p>
            Families cover international airfare, meals away from the villas and personal spending. Baggage allowances and room arrangements are still being worked out.
          </p>
          <h3>Family participation</h3>
          <p>
            The proposed group has room for 16 players. Plan for one parent or approved adult guardian per player. Siblings can join at the accompanying family rate.
          </p>
          <h3>Optional parent outing</h3>
          <p>A Chiva evening for parents depends on transport and player supervision arrangements.</p>
          <h3>Booking status</h3>
          <p>The trip is in planning. Families can use the calculator below to estimate their costs.</p>
        </aside>
      </section>
      <HouseholdCalculator />
    </>
  );
}
