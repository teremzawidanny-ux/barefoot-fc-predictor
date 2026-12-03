import { usePageTitle } from '@/components/group/Chrome';
import './apparel.css';

const TRACKSUITS = [
  { name: 'First Touch', asset: 'first-touch', detail: 'Midnight plum with bone lettering and tonal footprints.' },
  { name: 'Bone', asset: 'courtside', detail: 'Bone with dark sleeves and red trim.' },
  { name: 'Cartagena', asset: 'cartagena', detail: 'Turquoise with orange, navy and ivory panels.' },
  { name: 'Forest Green', asset: 'touchline', detail: 'Forest-green velour with contrast stripes.' },
  { name: 'After Dark', asset: 'midnight', detail: 'Charcoal with a reflective finish and tonal graphics.' },
];

function ConceptPhoto({ asset, description }: { asset: string; description: string }) {
  return (
    <figure className="apparel-photo">
      <img src={`/apparel/${asset}.webp`} alt={description} width="1536" height="1024" loading="lazy" decoding="async" />
    </figure>
  );
}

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
      <section className="apparel-range training-tops" id="training-tops" aria-labelledby="training-tops-title">
        <h2 id="training-tops-title">Youth training tops</h2>
        <p>Lightweight mesh concepts in Barefoot’s red, black and bone.</p>
        <figure className="apparel-photo">
          <img
            src="/apparel/youth-training-tops.webp"
            alt="Three Barefoot youth training tops in red with checkerboard shoulders, black with a tonal footprint, and bone with red piping"
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <ul className="training-colorways" aria-label="Training top colorways">
          <li><strong>Redline</strong><span>Red / ivory</span></li>
          <li><strong>Shadow</strong><span>Black / bone</span></li>
          <li><strong>Bone</strong><span>Bone / red</span></li>
        </ul>
        <figure className="apparel-photo">
          <img
            src="/apparel/youth-training-tops-club.webp"
            alt="Three Barefoot training tops with a red chest band, an offset black panel on bone, and black shoulders on tonal red"
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <ul className="training-colorways" aria-label="Additional training top concepts">
          <li><strong>Club Stripe</strong><span>Black / red</span></li>
          <li><strong>Off-Center</strong><span>Bone / black</span></li>
          <li><strong>Red Jacquard</strong><span>Red / black</span></li>
        </ul>
      </section>
      <section className="apparel-range" aria-labelledby="kit-title">
        <h2 id="kit-title">Academy kits and training tops</h2>
        <div className="concept-grid">
          <article>
            <ConceptPhoto asset="academy-collared-kits" description="Three collared Barefoot football kits in red, black and bone" />
            <h3>Collared academy kits</h3>
            <p>Three collared designs in Barefoot red, black and bone.</p>
          </article>
          <article>
            <ConceptPhoto asset="bold-training-tops" description="Youth tops with red checkerboard, blue and lime lightning graphics, and orange waves" />
            <h3>Graphic training tops</h3>
            <p>Red checkerboard, blue and lime lightning, and orange waves.</p>
          </article>
        </div>
      </section>
      <section className="apparel-range" aria-labelledby="apparel-range-title">
        <h2 id="apparel-range-title">Tracksuit collection</h2>
        <div className="concept-grid">
          {TRACKSUITS.map(({ name, asset, detail }) => (
            <article key={asset}>
              <ConceptPhoto asset={`${asset}-tracksuit`} description={`Front and back of the ${name} tracksuit concept. ${detail}`} />
              <h3>{name}</h3>
              <p>{detail}</p>
            </article>
          ))}
          <article>
            <ConceptPhoto asset="jacket-interiors" description="Inside views of all six tracksuit jackets, showing the linings and pockets" />
            <h3>Jacket interiors</h3>
            <p>Linings and inside pockets across the collection.</p>
          </article>
        </div>
      </section>
    </div>
  );
}
