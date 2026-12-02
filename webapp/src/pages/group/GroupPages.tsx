import { Link } from 'react-router-dom';
import { AtlasArt, DivisionArticle, Hero, TacticsArt, usePageTitle } from '@/components/group/Chrome';
import { ProgramDirectory } from '@/components/group/Directory';
import type { Division } from '@/group/programs';

export function GroupHomePage() {
  usePageTitle('Advanced football development');
  return (
    <>
      <Hero
        kicker="PLAYER DEVELOPMENT · JACKSONVILLE, FL"
        title={<>Advanced football<br /><em>development.</em></>}
        lede="Specialized training for competitive players. Work on the decisions your position demands, from the first look over your shoulder to the run that opens a finish."
        actions={(
          <>
            <Link className="btn" to="/#programs">Find a clinic or training session</Link>
            <Link className="textlink" to="/coaching">Meet Coach Danny</Link>
          </>
        )}
        art={<TacticsArt />}
      />
      <ProgramDirectory title="Jacksonville training schedule" showFilters />
      <section className="divisions" aria-label="Training divisions">
        <DivisionArticle
          chapter="POSITION-SPECIFIC TRAINING"
          title="Barefoot Performance"
          text="Position-specific work, attacking clinics and individual training for competitive players."
          href="/performance"
          action="Explore Performance"
        />
        <DivisionArticle
          chapter="TRAINING FORMATS"
          title="Barefoot Development"
          text="Futsal, camps and competitive development opportunities that put technique into play."
          href="/development"
          action="Explore Development"
        />
      </section>
      <section className="global">
        <div>
          <div className="chapter">BAREFOOT GLOBAL</div>
          <h2>Football, <em>across borders.</em></h2>
          <p>
            International football experiences build on the work we do on the training field. Explore the proposed family experience in Cartagena and the Medellín region.
          </p>
          <Link className="btn light" to="/global/colombia-2028">Explore Colombia 2028</Link>
          <p className="note"><Link className="textlink" to="/global">About Barefoot Global</Link></p>
        </div>
        <AtlasArt lazy />
      </section>
      <section className="apparel-teaser" aria-labelledby="apparel-teaser-title">
        <div>
          <div className="chapter">BAREFOOT APPAREL</div>
          <h2 id="apparel-teaser-title">The Redline Tracksuit</h2>
          <p>Explore the racing-red tracksuit and six youth training top concepts.</p>
        </div>
        <Link className="btn" to="/apparel">Explore apparel</Link>
      </section>
      <section className="divisions closing" aria-label="Coaching and community">
        <DivisionArticle
          chapter="FOUNDER & DIRECTOR"
          title="Coaching with purpose"
          text="Coach Danny founded Barefoot Football Collective and leads its football development work."
          href="/coaching"
          action="Coaching and methodology"
        />
        <article className="heritage">
          <img src="/barefoot-fc-logo.jpg" alt="Original Barefoot FC crest" loading="lazy" decoding="async" />
          <div>
            <div className="chapter">COMMUNITY</div>
            <h3>Barefoot FC</h3>
            <p>Footprints of Change. An independent initiative supporting access to football and education.</p>
            <Link className="textlink" to="/barefoot-fc">Explore Barefoot FC</Link>
          </div>
        </article>
      </section>
    </>
  );
}

export function DivisionPage({ division }: { division: Division }) {
  const performance = division === 'Performance';
  usePageTitle(performance ? 'Barefoot Performance' : 'Barefoot Development');
  return (
    <>
      <Hero
        kicker={performance ? 'BAREFOOT PERFORMANCE' : 'BAREFOOT DEVELOPMENT'}
        title={performance
          ? <>Train for the<br /><em>demands of the game.</em></>
          : <>Build skills<br /><em>under pressure.</em></>}
        lede={performance
          ? 'Specialized sessions for competitive players who want to work on a position, a technical action or a recurring match decision.'
          : 'Futsal and seasonal programs give players opportunities to apply technique and make decisions in game situations.'}
        actions={<a className="btn" href="#programs">{performance ? 'Explore sessions' : 'Explore formats'}</a>}
        art={performance ? <TacticsArt /> : undefined}
      />
      <ProgramDirectory title={performance ? 'Performance programs' : 'Development programs'} area={division} />
    </>
  );
}

export function GlobalPage() {
  usePageTitle('Barefoot Global');
  return (
    <>
      <Hero
        kicker="BAREFOOT GLOBAL"
        title={<>Football,<br /><em>across borders.</em></>}
        lede="Train with a different football community and share the experience with family. Proposed international experiences complement our coaching programs."
        actions={<Link className="btn" to="/global/colombia-2028">Colombia 2028</Link>}
        art={<AtlasArt />}
      />
      <section className="divisions destination-list">
        <DivisionArticle
          chapter="IN PLANNING"
          title="Colombia 2028"
          text="A proposed family football experience in Cartagena and the Medellín region."
          href="/global/colombia-2028"
          action="View itinerary and estimate"
        />
        <DivisionArticle
          chapter="FUTURE EXPLORATION"
          title="Europe and Africa"
          text="Potential regions for future experiences. Destinations, partners and dates are open."
        />
      </section>
    </>
  );
}

export function CoachingPage() {
  usePageTitle('Coaching and methodology');
  return (
    <>
      <Hero
        kicker="COACHING & METHODOLOGY"
        title={<>Train the decision<br /><em>as well as the touch.</em></>}
        lede="Coach Danny, founder and director, leads Barefoot’s football development work from Jacksonville, Florida."
        actions={<Link className="btn" to="/#programs">Explore training</Link>}
        art={<TacticsArt />}
      />
      <section className="divisions">
        <DivisionArticle
          chapter="READ THE PLAY"
          title="Start with a match problem"
          text="What does the player need to see before the ball arrives? Use that question to frame the training focus."
          href="/programs/advanced-attacking"
          action="See Advanced Attacking"
        />
        <DivisionArticle
          chapter="APPLY THE SKILL"
          title="Put the action under pressure"
          text="Use a defender, a direction and a target to give the same technical action a match context."
          href="/programs/futsal"
          action="See Futsal"
        />
      </section>
    </>
  );
}

export function BarefootFcPage() {
  usePageTitle('Barefoot FC');
  return (
    <>
      <Hero
        kicker="BAREFOOT FC · COMMUNITY"
        title={<>Footprints<br /><em>of Change.</em></>}
        lede="Barefoot FC is an independent community initiative supporting access to football and education. Its charitable work is managed separately from Barefoot Football Collective’s training and travel programs."
        art={(
          <figure className="crest-feature">
            <img src="/barefoot-fc-logo.jpg" alt="Original Barefoot FC crest, Footprints of Change" />
          </figure>
        )}
      />
      <section className="divisions">
        <DivisionArticle
          chapter="SEPARATE BOOKS"
          title="Not a group product"
          text="Training fees and travel estimates on this site are commercial. They are not donations to Barefoot FC. This page does not publish a registration, tax status, or account number."
        />
        <DivisionArticle
          chapter="ARCHIVE"
          title="World Cup predictor"
          text="The 2026 prediction challenge remains available as a Barefoot FC archive. On this staging site it runs from a device fixture and does not open group registrations or charity accounts."
          href="/archive/predictor"
          action="Open the archived predictor"
        />
      </section>
    </>
  );
}
