import { Link, useSearchParams } from 'react-router-dom';
import { PROGRAMS, programPath, type Division } from '@/group/programs';

const FILTERS = ['All', 'Performance', 'Development'] as const;

export function ProgramDirectory({
  title,
  area,
  showFilters = false,
}: {
  title: string;
  area?: Division;
  showFilters?: boolean;
}) {
  const [params, setParams] = useSearchParams();
  const requested = params.get('training');
  const filter = requested === 'Performance' || requested === 'Development' ? requested : 'All';

  function applyFilter(next: string) {
    const updated = new URLSearchParams(params);
    if (next === 'All') updated.delete('training');
    else updated.set('training', next);
    setParams(updated, { replace: true });
  }

  const rows = area ? PROGRAMS.filter((program) => program.division === area) : PROGRAMS;

  return (
    <section id="programs" className="directory" aria-labelledby="programs-title" tabIndex={-1}>
      <div className="chapter">JACKSONVILLE TRAINING</div>
      <div className="sectionhead">
        <h2 id="programs-title">{title}</h2>
        {showFilters ? (
          <div className="filters" aria-label="Program filters">
            {FILTERS.map((name) => (
              <button
                key={name}
                type="button"
                data-filter={name}
                aria-pressed={filter === name}
                onClick={() => applyFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <div className="list">
        {rows.map((program) => {
          const hidden = showFilters && filter !== 'All' && program.division !== filter;
          return (
            <Link
              key={program.slug}
              className="row"
              data-area={program.division}
              hidden={hidden}
              to={programPath(program.slug)}
            >
              <strong>{program.name}</strong>
              <small className="date">{program.window}</small>
              <small className="price">{program.priceLabel}</small>
              <span className="arrow" aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
