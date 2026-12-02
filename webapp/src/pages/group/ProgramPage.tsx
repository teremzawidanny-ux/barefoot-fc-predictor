import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Hero, usePageTitle } from '@/components/group/Chrome';
import { getProgram } from '@/group/programs';
import { useShortlist } from '@/group/useShortlist';

export function ProgramPage() {
  const { slug } = useParams();
  const program = getProgram(slug);
  const [params] = useSearchParams();
  const requested = Number(params.get('option'));
  const initialOption = program && Number.isInteger(requested) && program.options[requested] ? requested : 0;
  usePageTitle(program?.name ?? 'Program');
  const shortlist = useShortlist();
  const [optionIndex, setOptionIndex] = useState(initialOption);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    setOptionIndex(initialOption);
    setFeedback('');
  }, [slug, initialOption]);

  if (!program) {
    return (
      <Hero
        kicker="TRAINING PROGRAMS"
        title="Program not listed."
        lede="Browse the training directory for current clinics and programs."
        actions={<Link className="textlink" to="/#programs">All training programs</Link>}
      />
    );
  }

  const current = program;
  const saved = shortlist.has(current.slug, optionIndex);

  function toggleSave() {
    const result = shortlist.toggle(current.slug, optionIndex);
    setFeedback(
      result.stored
        ? (result.removed ? 'Removed from your shortlist.' : 'Saved to your shortlist.')
        : 'Device storage is unavailable. This selection will reset on navigation.',
    );
  }

  return (
    <>
      <Hero
        kicker={`BAREFOOT ${current.division.toUpperCase()}`}
        title={current.name}
        lede={current.work}
        actions={<Link className="textlink" to="/#programs">All training programs</Link>}
      />
      <section className="detail-layout">
        <div className="editorial">
          <h2>Who it’s for</h2>
          <p>{current.fit}</p>
          <h2>Training focus</h2>
          <p>{current.specialization}</p>
          <h2>Format and duration</h2>
          <p>{current.format}</p>
          {current.schedule && (
            <>
              <h2>Schedule</h2>
              <dl className="program-schedule">
                {current.schedule.map(({ label, detail }) => (
                  <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
                ))}
              </dl>
            </>
          )}
          {current.scheduleNote && <p>{current.scheduleNote}</p>}
          {current.schoolCalendar && (
            <a className="textlink" href={current.schoolCalendar}>Duval County school calendar</a>
          )}
        </div>
        <aside className="booking" aria-label="Program options">
          <h2>Session options</h2>
          <dl className="facts">
            <div><dt>When</dt><dd>{current.window}</dd></div>
            {current.venue && <div><dt>Where</dt><dd>{current.venue}</dd></div>}
            <div><dt>Price (USD)</dt><dd>{current.priceLabel}</dd></div>
            <div><dt>Group capacity</dt><dd>{current.capacity}</dd></div>
          </dl>
          <label htmlFor="format">Select a format</label>
          <select
            id="format"
            value={optionIndex}
            onChange={(event) => {
              setOptionIndex(Number(event.target.value));
              setFeedback('');
            }}
          >
            {current.options.map((option, index) => (
              <option key={option} value={index}>{option}</option>
            ))}
          </select>
          <div className="booking-actions">
            <button className="btn" type="button" onClick={toggleSave}>
              {saved ? 'Remove from shortlist' : 'Save to shortlist'}
            </button>
          </div>
          <p className="note">Saved on this device. Registration opens separately.</p>
          <p id="feedback" role="status">{feedback}</p>
        </aside>
      </section>
    </>
  );
}
