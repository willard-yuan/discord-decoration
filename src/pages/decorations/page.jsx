import { useState } from 'preact/hooks';
import { useLocation } from 'preact-iso';
import Navbar from '@/components/Navbar.jsx';
import Footer from '@/components/Footer.jsx';
import { collections, collectionForRoute, composerUrl } from './collections.js';
import './style.css';

const base = import.meta.env.VITE_BASE_IMAGE_URL || '';
export default function DecorationCollection() {
  const { path } = useLocation();
  const collection = collectionForRoute(path);
  const [playing, setPlaying] = useState(null);
  if (!collection) return null;
  return <><Navbar /><main className="decoration-collection" lang="en">
    <nav aria-label="Breadcrumb" className="collection-breadcrumb">
      <a href="/">Home</a><span aria-hidden="true"> / </span>
      <a href="/discord_avatar_decoration/">Avatar decorations</a><span aria-hidden="true"> / </span>
      <span aria-current="page">{collection.label}</span>
    </nav>
    <header><p className="collection-eyebrow">PICK A FRAME. MAKE IT YOURS.</p>
      <h1>{collection.heading}</h1><p>{collection.intro}</p>
      <p className="collection-disclosure">Free image composition. This does not unlock native Discord decorations or Nitro features.</p>
    </header>
    <nav aria-label="Decoration collections" className="collection-links">
      {Object.entries(collections).map(([slug, c]) => <a key={slug} href={`/decorations/${slug}/`} aria-current={c === collection ? 'page' : undefined}>{c.label}</a>)}
    </nav>
    <section aria-label="Selected avatar and decoration pairings" className="collection-grid">
      {collection.items.map((item, i) => <article key={item.id} id={item.id} className="collection-card">
        <div className="collection-pairing">
          <img src={`${base}/avatars/${item.avatar.replace(/\.png$/, '.webp')}`} alt="Suggested avatar" width="144" height="144" loading={i < 3 ? 'eager' : 'lazy'} className="collection-avatar" />
          <img src={`${base}/${playing === item.id ? 'decorations/' + item.id + '.webp' : 'mdecorations/' + item.id + '.webp'}`} alt={`${item.name} frame`} width="176" height="176" loading={i < 3 ? 'eager' : 'lazy'} className="collection-frame" />
        </div>
        <h2>{item.name}</h2><p>{item.note}</p>
        <button type="button" aria-pressed={playing === item.id} aria-label={`Preview animation: ${item.name}`} onClick={() => setPlaying(playing === item.id ? null : item.id)}>{playing === item.id ? 'Stop animation' : 'Preview animation'}</button>
        <a className="collection-use" href={composerUrl(item)} aria-label={`Use ${item.name} pairing`}>Use this pairing <span aria-hidden="true">→</span></a>
      </article>)}
    </section>
    {collection === collections.ideas && (
      <section className="collection-guide">
        <h2>Which frame fits your avatar?</h2>
        <p>For a close-up portrait, compare <a href="/decorations/cat-ears/">classic cat ears and neon hoodies</a>. Ears leave the cheeks open, while a hood works best with room on both sides.</p>
        <p>For a simple logo, try <a href="/decorations/cute/">cute bunny and heart decorations</a>. Start with Mochi Bunny for a small accent above the logo or Heartbloom for detail around the edges.</p>
      </section>
    )}
    {collection === collections['cat-ears'] && (
      <section className="collection-guide">
        <h2>Christmas and Halloween cat ears</h2>
        <p>Switch from <a href="#cat_ears">classic ears</a> to <a href="#santa_cat_ears">Holiday Cat Ears</a> for Christmas. The red hat sits lower than the bare ears. Check the space between the brim and your eyes at chat size before saving.</p>
        <p>For Halloween, compare <a href="#spooky_cat_ears">Spooky Cat Ears</a> with <a href="#spooky_cat_ears_midnight">Midnight</a>. Both previews use the same blue avatar so you can judge the ear colors without changing the face.</p>
      </section>
    )}
    <section className="collection-guide"><h2>Make the pairing your own</h2><p>{collection.advice}</p>
      <ol><li>Choose a pairing above to open the composer with both images selected.</li><li>Keep the example avatar, choose another preset, or upload your own image.</li><li>Preview the result, then generate and save your GIF. Use the frame extractor if you need a still image.</li></ol>
      <p>Using an animated avatar in Discord requires Nitro. A composed image is not an account-owned decoration. See the <a href="/how-to-use/">step-by-step guide</a> for the full workflow.</p>
    </section>
    <section className="collection-guide"><h2>Questions about this collection</h2>
      {collection.questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <details><summary>Does this give me a native Discord decoration?</summary><p>No. The tool combines an avatar and a frame into an image. It does not add items to your account or bypass Discord feature requirements.</p></details>
    </section>
    <p className="collection-more">Looking for a specific name? <a href="/discord_avatar_decoration/">Browse all avatar decorations</a> or <a href="/discord_avatar/">choose another avatar</a>.</p>
  </main><Footer /></>;
}
