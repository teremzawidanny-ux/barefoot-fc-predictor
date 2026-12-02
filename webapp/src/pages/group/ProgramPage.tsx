import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Hero, usePageTitle } from '@/components/group/Chrome';
import { DUVAL_CALENDAR_URL, DUVAL_SPRING_BREAK, getProgram, registrationStatus } from '@/group/programs';
import { useShortlist } from '@/group/useShortlist';
import { simulateStagingAction, simulationCopy, type SimulationKind, type SimulationReceipt } from '@/group/simulation';

export function ProgramPage() {
  const { slug } = useParams();
  const program = getProgram(slug);
  usePageTitle(program?.name ?? 'Program');
  const shortlist = useShortlist();
  const [optionIndex, setOptionIndex] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [receipt, setReceipt] = useState<SimulationReceipt | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setOptionIndex(0);
    setFeedback('');
    setReceipt(null);
  }, [slug]);
  const actionRef = useRef<HTMLButtonElement>(null);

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
  const kind: SimulationKind = current.simulatedRegistration ? 'registration' : 'inquiry';
  const copy = simulationCopy(kind);
  const selected = current.options[optionIndex] ?? current.options[0];
  const saved = shortlist.has(current.slug, optionIndex);

  function openReview() {
    setReceipt(null);
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>('.close')?.focus();
  }

  function confirm() {
    setReceipt(simulateStagingAction(kind, selected));
    dialogRef.current?.querySelector<HTMLButtonElement>('.close')?.focus();
  }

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
          <h2>What makes it specialized</h2>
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
          {current.window === DUVAL_SPRING_BREAK && (
            <a className="textlink" href={DUVAL_CALENDAR_URL}>Duval County school calendar</a>
          )}
        </div>
        <aside className="booking" aria-label="Program options">
          <h2>Session options</h2>
          <dl className="facts">
            <div><dt>When</dt><dd>{current.window}</dd></div>
            {current.venue && <div><dt>Where</dt><dd>{current.venue}</dd></div>}
            <div><dt>Price (USD)</dt><dd>{current.priceLabel}</dd></div>
            <div><dt>Group capacity</dt><dd>{current.capacity}</dd></div>
            <div><dt>Registration status</dt><dd>{registrationStatus(current)}</dd></div>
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
            <button ref={actionRef} className="btn" type="button" onClick={openReview}>
              {current.simulatedRegistration ? 'Simulate registration' : 'Preview inquiry'}
            </button>
            <button className="secondary" type="button" onClick={toggleSave}>
              {saved ? 'Remove from shortlist' : 'Save to shortlist'}
            </button>
          </div>
          <p id="feedback" role="status">{feedback}</p>
        </aside>
      </section>
      <dialog
        ref={dialogRef}
        aria-labelledby="panel-title"
        onClose={() => actionRef.current?.focus()}
      >
        <button className="close" type="button" aria-label="Close" onClick={() => dialogRef.current?.close()}>
          ×
        </button>
        <h2 id="panel-title">{receipt ? copy.receiptTitle : copy.title}</h2>
        <p>{receipt ? receipt.optionLabel : `${selected} · Sample Player and Sample Guardian`}</p>
        <p className="note">{receipt ? receipt.statement : copy.note}</p>
        {receipt ? null : (
          <button className="btn" type="button" onClick={confirm}>{copy.confirm}</button>
        )}
      </dialog>
    </>
  );
}
