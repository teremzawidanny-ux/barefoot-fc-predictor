import { Link } from 'react-router-dom';
import { useRef, useState } from 'react';
import { AtlasArt, Hero, usePageTitle } from '@/components/group/Chrome';
import { HouseholdCalculator } from '@/components/group/HouseholdCalculator';
import { COLOMBIA_WINDOW, ITINERARY, PROPOSED_PLACES } from '@/group/colombia';
import { simulateStagingAction, simulationCopy, type SimulationReceipt } from '@/group/simulation';

export function ColombiaPage() {
  usePageTitle('Colombia 2028');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const [receipt, setReceipt] = useState<SimulationReceipt | null>(null);
  const copy = simulationCopy('travel-inquiry');

  function openInquiry() {
    setReceipt(null);
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>('.close')?.focus();
  }

  function confirm() {
    setReceipt(simulateStagingAction('travel-inquiry', `${COLOMBIA_WINDOW} · sample household`));
    dialogRef.current?.querySelector<HTMLButtonElement>('.close')?.focus();
  }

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
            Every day below is a proposal. Tierra Bomba, the Rosario Islands yacht excursion, Bello, Comuna 13, Tres Cruces, and the parent Chiva are not confirmed arrangements. Europe and Africa are not part of this plan.
          </p>
          {ITINERARY.map((day) => (
            <article className="itinerary" key={`${day.when}-${day.place}`}>
              <div className="chapter">{day.when}</div>
              <h3>{day.place}</h3>
              <p>{day.detail}</p>
            </article>
          ))}
          <h2>Places in the proposal</h2>
          <div className="place-list">
            {PROPOSED_PLACES.map((place) => (
              <div key={place.name}>
                <strong>{place.name}</strong>
                <p>{place.note}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="booking">
          <h2>Package planning</h2>
          <h3>Proposed inclusions</h3>
          <p>
            Football sessions and match arrangements, family accommodation in both regions, scheduled domestic flight and ground transfers, and four group dinners.
          </p>
          <h3>Family-arranged expenses</h3>
          <p>
            International airfare, three independent dinners and personal expenses. Other meals, baggage, accommodation standards, room allocations and optional outings are pending.
          </p>
          <h3>Family participation</h3>
          <p>
            Every participating child needs an accompanying parent or approved adult guardian. Lodging options, guardian approvals and supervision arrangements require confirmation before booking.
          </p>
          <h3>Not open for booking</h3>
          <p>Binding travel registration is not accepted. The yacht day, Chiva, and neighborhood visits stay provisional until a supplier is confirmed.</p>
          <div className="booking-actions">
            <button ref={openRef} className="secondary" type="button" onClick={openInquiry}>
              Preview planning inquiry
            </button>
          </div>
        </aside>
      </section>
      <HouseholdCalculator />
      <dialog
        ref={dialogRef}
        aria-labelledby="travel-title"
        onClose={() => openRef.current?.focus()}
      >
        <button className="close" type="button" aria-label="Close" onClick={() => dialogRef.current?.close()}>
          ×
        </button>
        <h2 id="travel-title">{receipt ? copy.receiptTitle : copy.title}</h2>
        <p>{receipt ? receipt.optionLabel : `${COLOMBIA_WINDOW} · Sample Player and Sample Guardian`}</p>
        <p className="note">{receipt ? receipt.statement : copy.note}</p>
        {receipt ? null : (
          <button className="btn" type="button" onClick={confirm}>{copy.confirm}</button>
        )}
      </dialog>
    </>
  );
}
