import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Hero, usePageTitle } from '@/components/group/Chrome';
import { useShortlist } from '@/group/useShortlist';

export function ShortlistPage() {
  usePageTitle('Your shortlist');
  const { items, remove, clear } = useShortlist();
  const [status, setStatus] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const exploreRef = useRef<HTMLAnchorElement>(null);
  const pendingFocus = useRef<number | null>(null);

  useEffect(() => {
    if (pendingFocus.current === null) return;
    const index = pendingFocus.current;
    pendingFocus.current = null;
    const buttons = listRef.current?.querySelectorAll('button');
    if (!buttons || buttons.length === 0) {
      exploreRef.current?.focus();
      return;
    }
    buttons[Math.min(index, buttons.length - 1)]?.focus();
  }, [items]);

  return (
    <>
      <Hero
        kicker="TRAINING PROGRAMS"
        title="Your shortlist."
        lede="Compare the session formats you saved on this device."
        actions={<Link ref={exploreRef} className="textlink" to="/#programs">Explore training</Link>}
      />
      <section className="directory" id="saved">
        <div id="saved-list" ref={listRef}>
          {items.length === 0 ? 'Your shortlist is empty.' : items.map((item, index) => (
            <div className="saved-row" key={item.id}>
              <Link to={`/programs/${item.slug}?option=${item.optionIndex}`}>{item.name}</Link>
              <span>{item.optionLabel}</span>
              <button
                className="secondary"
                type="button"
                aria-label={`Remove ${item.name} · ${item.optionLabel}`}
                onClick={() => {
                  pendingFocus.current = index;
                  const stored = remove(item.id);
                  setStatus(stored ? 'Removed from your shortlist.' : 'Device storage is unavailable.');
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        {items.length === 0 ? null : (
          <button
            type="button"
            className="secondary"
            id="clear"
            onClick={() => {
              pendingFocus.current = 0;
              const stored = clear();
              setStatus(stored ? 'Shortlist cleared.' : 'Device storage is unavailable.');
            }}
          >
            Clear shortlist
          </button>
        )}
        <p role="status" id="saved-status">{status}</p>
      </section>
    </>
  );
}
