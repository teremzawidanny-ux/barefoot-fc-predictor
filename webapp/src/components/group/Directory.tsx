import { Link, useSearchParams } from 'react-router-dom';
import { HOLIDAY_PROGRAM_SLUGS, PROGRAMS, getProgram, programPath, type Division } from '@/group/programs';

const FEATURED_SLUGS = ['spring-break-tryout-prep', 'spring-break-striker-clinics', 'summer-with-coach-danny'];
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

  const rows = PROGRAMS.filter((program) =>
    program.slug !== 'camps-development' && (!area || program.division === area)
  );
  const showFeatured = showFilters && filter === 'All';
  const holiday = HOLIDAY_PROGRAM_SLUGS.map(getProgram).filter((program) => program !== undefined);
  const featured = FEATURED_SLUGS.map(getProgram).filter((program) => program !== undefined);
  const visible = rows.filter((program) => {
    if (showFeatured) return !FEATURED_SLUGS.includes(program.slug) && !HOLIDAY_PROGRAM_SLUGS.includes(program.slug);
    return !showFilters || program.division === filter;
  });

  return (
    <section id="programs" className="directory" aria-labelledby="programs-title" tabIndex={-1}>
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
      {showFeatured && (
        <div className="featured-programs" aria-label="December 21–23 holiday clinics">
          {holiday.map((program) => (
            <Link key={program.slug} to={programPath(program.slug)}>
              <span>{program.window}</span>
              <strong>{program.name}</strong>
              <span>{program.priceLabel} · {program.capacity}</span>
            </Link>
          ))}
        </div>
      )}
      {showFeatured && (
        <div className="featured-programs" aria-label="Spring and summer 2027">
          {featured.map((program) => (
            <Link key={program.slug} to={programPath(program.slug)}>
              <span>{program.window}</span>
              <strong>{program.name}</strong>
              {program.slug === 'spring-break-tryout-prep' && <span>{program.capacity} · {program.priceLabel}</span>}
              {program.slug === 'summer-with-coach-danny' && <span>{program.options.length} training options</span>}
            </Link>
          ))}
        </div>
      )}
      <div className="list">
        {visible.map((program) => (
          <Link key={program.slug} className="row" data-area={program.division} to={programPath(program.slug)}>
            <strong>{program.name}</strong>
            <small className="date">{program.window}</small>
            <small className="price">{program.priceLabel}</small>
            <span className="arrow" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
