import { usePageTitle } from '@/components/group/Chrome';
import './apparel.css';

export default function ApparelPage() {
  usePageTitle('Apparel');

  return (
    <div className="apparel">
      <section className="apparel-lead" aria-labelledby="redline-title">
        <div className="apparel-intro">
          <div className="chapter">BAREFOOT APPAREL</div>
          <h1 id="redline-title">Redline<br /><em>Tracksuit.</em></h1>
          <p>Racing red tricot, an ivory checkerboard stripe and a relaxed straight leg. The high-collar jacket opens from the top or hem with a two-way front zip.</p>
          <dl className="apparel-details">
            <div><dt>Color</dt><dd>Racing red / ivory / black</dd></div>
            <div><dt>Set</dt><dd>Track jacket and pants</dd></div>
            <div><dt>Closure</dt><dd>Two-way metal zipper</dd></div>
          </dl>
          <p className="apparel-status">Design concept · Release date and pricing to come</p>
        </div>
        <figure className="apparel-photo apparel-hero-photo">
          <img
            src="/apparel/redline-tracksuit.webp"
            alt="Racing red Barefoot tracksuit with ivory and black checkerboard stripes"
            width="1536"
            height="1024"
            fetchPriority="high"
          />
        </figure>
      </section>
      <section className="apparel-range" aria-labelledby="apparel-range-title">
        <h2 id="apparel-range-title">More from Barefoot</h2>
        <div className="apparel-cards">
          <article>
            <figure className="apparel-photo">
              <img
                src="/apparel/first-touch-tracksuit.webp"
                alt="Front and back of the midnight plum First Touch tracksuit with bone Barefoot Football Collective lettering"
                width="1536"
                height="1024"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <h3>First Touch Tracksuit</h3>
            <p>Matte midnight plum, tonal footprints and a two-way brass zipper.</p>
          </article>
          <article>
            <figure className="apparel-photo">
              <img
                src="/apparel/training-shirts.webp"
                alt="Black and bone Barefoot training shirts with red seam accents"
                width="1536"
                height="1024"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <h3>Training Shirts</h3>
            <p>Lightweight mesh in black and bone.</p>
          </article>
        </div>
      </section>
    </div>
  );
}
