import { useRef, useState, type FormEvent } from 'react';
import { estimateHousehold } from '@/group/pricing';

export function HouseholdCalculator() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const initial = estimateHousehold(1, 1, 0);
  const [quote, setQuote] = useState(initial.ok ? initial.formatted : '');

  function open() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>('.close')?.focus();
  }

  function onInput(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const children = form.elements.namedItem('children');
    const guardians = form.elements.namedItem('guardians');
    const relatives = form.elements.namedItem('relatives');
    if (!(children instanceof HTMLInputElement) || !(guardians instanceof HTMLInputElement) || !(relatives instanceof HTMLInputElement)) {
      return;
    }
    const result = estimateHousehold(children.valueAsNumber, guardians.valueAsNumber, relatives.valueAsNumber);
    setQuote(result.ok ? result.formatted : result.message);
  }

  return (
    <>
      <section className="directory" id="estimate">
        <div className="chapter">PROVISIONAL PRICING · USD</div>
        <div className="sectionhead">
          <h2>Household estimate</h2>
          <button className="btn" id="open-estimate" type="button" ref={openRef} onClick={open}>
            Open calculator
          </button>
        </div>
        <p>$2,000 per participating player and $500 per accompanying guardian or relative. Bookings are pending.</p>
      </section>
      <dialog
        ref={dialogRef}
        id="panel"
        aria-labelledby="panel-title"
        onClose={() => openRef.current?.focus()}
      >
        <button className="close" type="button" aria-label="Close calculator" onClick={() => dialogRef.current?.close()}>
          ×
        </button>
        <h2 id="panel-title">Household estimate</h2>
        <p>
          Count approved adult guardians and other relatives separately. One guardian can accompany multiple children in the same household for this estimate.
        </p>
        <form id="household" onSubmit={(event) => event.preventDefault()} onInput={onInput}>
          <div className="household-fields">
            <label>
              Participating children · $2,000 each
              <input name="children" type="number" inputMode="numeric" min={1} step={1} defaultValue={1} required />
            </label>
            <label>
              Parent or approved adult guardian · $500 each
              <input name="guardians" type="number" inputMode="numeric" min={1} step={1} defaultValue={1} required />
            </label>
            <label>
              Other accompanying relatives · $500 each
              <input name="relatives" type="number" inputMode="numeric" min={0} step={1} defaultValue={0} required />
            </label>
          </div>
          <output className="quote" id="total" aria-live="polite">{quote}</output>
        </form>
        <p className="note">
          Planning estimate only. International airfare is separate. Dates, suppliers and rates remain provisional.
        </p>
      </dialog>
    </>
  );
}
