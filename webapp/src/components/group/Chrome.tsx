import { useEffect, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useShortlist } from '@/group/useShortlist';

const NAV = [
  { label: 'Performance', to: '/performance' },
  { label: 'Development', to: '/development' },
  { label: 'Global', to: '/global' },
  { label: 'Coaching', to: '/coaching' },
  { label: 'Apparel', to: '/apparel' },
  { label: 'Barefoot FC', to: '/barefoot-fc' },
];

export function usePageTitle(title: string): void {
  useEffect(() => {
    document.title = `${title} · Barefoot Football Collective`;
  }, [title]);
}

export function GroupLayout() {
  const location = useLocation();

  useEffect(() => {
    document.body.classList.add('bfg-active');
    return () => document.body.classList.remove('bfg-active');
  }, []);

  useEffect(() => {
    const base = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, '');
    const existing = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!base) {
      existing?.remove();
      return;
    }
    const link = existing ?? document.createElement('link');
    link.rel = 'canonical';
    link.href = `${base}${location.pathname}`;
    if (!existing) document.head.appendChild(link);
    return () => link.remove();
  }, [location.pathname]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (location.hash === '#programs') {
      const directory = document.getElementById('programs');
      directory?.focus({ preventScroll: true });
      directory?.scrollIntoView();
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="bfg">
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}

export function SiteHeader() {
  const { count } = useShortlist();
  return (
    <header>
      <Link className="identity" to="/">
        <img src="/barefoot-fc-logo.jpg" alt="" />
        <strong>
          Barefoot
          <span>Football Collective</span>
        </strong>
      </Link>
      <nav aria-label="Main navigation">
        {NAV.map((item) => (
          <NavLink key={item.to} to={item.to}>{item.label}</NavLink>
        ))}
      </nav>
      <Link className="navcta" to="/shortlist">
        Shortlist<span data-count="">{count > 0 ? ` (${count})` : ''}</span>
      </Link>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <strong>Barefoot Football Collective</strong>
      <Link to="/archive/predictor">Archived predictor</Link>
      <span>Jacksonville, Florida · Design preview</span>
    </footer>
  );
}

export function Hero({
  kicker,
  title,
  lede,
  actions,
  art,
}: {
  kicker: string;
  title: ReactNode;
  lede: string;
  actions?: ReactNode;
  art?: ReactNode;
}) {
  return (
    <section className={art ? 'hero split' : 'hero'}>
      <div className="intro">
        <div className="kicker"><i />{kicker}</div>
        <h1>{title}</h1>
        <p>{lede}</p>
        {actions ? <div className="actions">{actions}</div> : null}
      </div>
      {art ? art : null}
    </section>
  );
}

export function TacticsArt() {
  return (
    <figure className="tactics">
      <img
        src="/tactics.svg"
        alt="A pass inside draws defenders as a third player runs from the wing into the area"
      />
      <figcaption>
        <span>ATTACKING MOVEMENT</span>
        <span>Pass · Support · Run</span>
      </figcaption>
    </figure>
  );
}

export function AtlasArt({ lazy = false }: { lazy?: boolean } = {}) {
  return (
    <figure className="atlas">
      <div className="arthead">
        <span>BAREFOOT GLOBAL</span>
        <span>FIELD ATLAS</span>
      </div>
      <img
        src="/atlas.svg"
        alt="Globe connecting Jacksonville, Cartagena and Medellín"
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
      />
      <figcaption>
        <span>Jacksonville / Cartagena / Medellín</span>
        <span>FL — CO</span>
      </figcaption>
    </figure>
  );
}

export function DivisionArticle({
  chapter,
  title,
  text,
  href,
  action,
}: {
  chapter: string;
  title: string;
  text: string;
  href?: string;
  action?: string;
}) {
  return (
    <article>
      <div className="chapter">{chapter}</div>
      <h3>{title}</h3>
      <p>{text}</p>
      {href && action ? <Link className="textlink" to={href}>{action}</Link> : null}
    </article>
  );
}
