import ArticleByline from "@/components/ArticleByline.jsx";
import Navbar from "@/components/Navbar.jsx";
import Footer from "@/components/Footer.jsx";
import Breadcrumb from "@/components/Breadcrumb.jsx";
import "../../guides/guide.css";

export default function DiscordAvatarDecorationsArticle() {
  return <div className="min-h-screen bg-surface-overlay">
    <Navbar /><Breadcrumb title="How to Get Free Discord Avatar Decorations" />
    <ArticleByline route="/blog/discord-avatar-decorations" />
    <main className="decoration-guide"><article>
      <h1>How to Get Free Discord Avatar Decorations</h1>
      <p>There are two different routes: claim eligible official Discord rewards for a native decoration, or make a decorated avatar image for free with our composer. Only official rewards and purchases can add a decoration to your Discord account.</p>
      <nav aria-label="In this guide"><a href="#official">Official free options</a><a href="#make-an-image">Make a free avatar image</a><a href="#questions">Common questions</a></nav>
      <section id="compare"><h2>Native decoration or decorated avatar image?</h2>
        <div className="guide-table"><table><caption>Choose the result you want before starting</caption><thead><tr><th scope="col">What changes?</th><th scope="col">Native Discord decoration</th><th scope="col">Composed avatar image</th></tr></thead><tbody>
          <tr><th scope="row">Where you apply it</th><td>Discord’s Change Decoration menu</td><td>Discord’s Change Avatar menu</td></tr>
          <tr><th scope="row">How you get it</th><td>Official Shop purchases or eligible rewards</td><td>Combine an avatar and a frame in this site’s free composer</td></tr>
          <tr><th scope="row">What you receive</th><td>A decoration available to your account under its offer terms</td><td>A GIF or a still PNG with the frame included in the image</td></tr>
          <tr><th scope="row">Animation</th><td>Managed by Discord as a separate decoration</td><td>Uploading an animated avatar requires Nitro; a PNG stays still</td></tr>
        </tbody></table></div>
        <p>A downloaded image does not unlock a Shop item. Our gallery is a way to browse and compose images, not a list of official items currently available for free.</p>
      </section>
      <section id="official"><h2>How can you get a native Discord decoration for free?</h2>
        <h3>1. Check eligible Discord Quests</h3>
        <p>Open Discord’s Quests area and inspect the reward before accepting a Quest. Some offers provide an avatar decoration; others award Orbs or different rewards. Complete the stated requirements and claim the reward before the deadline.</p>
        <p>Availability, regions, supported devices and reward access periods vary. Check the offer’s own terms rather than assuming every Quest gives a permanent decoration. Discord’s <a href="https://support.discord.com/hc/en-us/articles/22225719947543-Discord-Quests-FAQ">Quests FAQ</a> explains eligibility and claiming.</p>
        <h3>2. Check the Orbs Shop</h3>
        <p>You can earn Orbs from eligible Quests and selected promotions, then redeem them for eligible items in the Orbs Shop. Look for the decoration you want and check its Orbs cost and terms. The selection may change; not every Shop item is available through Orbs.</p>
        <p>Follow the <a href="https://support.discord.com/hc/en-us/articles/30593690165783-Discord-Orbs-FAQ">official Discord Orbs guide</a> for earning and redeeming instructions.</p>
        <h3>3. Apply the claimed decoration</h3>
        <p>Once a reward is available to your account, open Discord’s profile settings and use <strong>Change Decoration</strong>. See the <a href="https://support.discord.com/hc/en-us/articles/13410113109911-Avatar-Decorations-FAQ">Avatar Decorations FAQ</a> for the official application steps. This guide does not promise that a specific free promotion is active today.</p>
      </section>
      <section id="make-an-image"><h2>How to make a decorated avatar image for free</h2>
        <p>If you want a downloadable profile picture, our composer combines an avatar with a decorative frame. Browse {__CATALOG_DECORATIONS__} unique decorations and {__CATALOG_AVATARS__} preset avatars, or upload your own avatar. These counts come from the site’s current selectable catalog.</p>
        <ol><li><a href="/decorations/ideas/">Choose a curated pairing</a> and select <strong>Use this pairing</strong>, or search the <a href="/discord_avatar_decoration/">decoration gallery</a> by name or theme.</li>
          <li>Check the combination in the composer. Replace the avatar with your own image if you prefer.</li>
          <li>Select <strong>Save Avatar</strong>, wait for generation, then choose <strong>Save Animated GIF</strong>.</li>
          <li>For a still PNG, select <strong>Extract still image</strong>, then <strong>Extract Frames</strong> in the extractor and click a frame to download it.</li>
          <li>Upload the downloaded file through Discord’s <strong>Change Avatar</strong> setting and save your changes.</li></ol>
        <p>The frame is part of the exported image and may be affected by Discord’s circular avatar crop. Animated avatar uploads require Nitro; use a PNG when you need a still avatar. Discord documents this in its <a href="https://support.discord.com/hc/en-us/articles/4403147417623-Custom-Profiles">Custom Profiles guide</a>.</p>
        <p>For the full button-by-button workflow and troubleshooting, follow <a href="/how-to-use/">how to make and use a decorated Discord avatar</a>.</p>
        <a className="guide-cta" href="/?decoration=cat_ears&avatar=wumpus_1.png#profile-preview">Try a free avatar pairing</a>
      </section>
      <section id="questions"><h2>Common questions about free Discord decorations</h2>
        <h3>Can I use this without Nitro?</h3><p>You can compose and download images here without Nitro. Use a still PNG for an avatar that does not need animation. Official decoration ownership and animated avatar eligibility are separate Discord account features.</p>
        <h3>Does downloading a decoration add it to my Discord inventory?</h3><p>No. This site exports an image. It cannot grant a native decoration, claim an official reward for you or bypass Discord’s account requirements.</p>
        <h3>Can I download a decorated avatar as a PNG?</h3><p>Yes. Generate the composition, choose Extract still image, extract its frames and click one to save a PNG. The result includes both your avatar and the frame; it is not an account-unlocking file.</p>
        <h3>Where can I find cat ears or cute decorations?</h3><p>Start with our <a href="/decorations/cat-ears/">cat-ear pairings</a> or <a href="/decorations/cute/">cute avatar pairings</a>. Each selection can be opened in the composer, previewed and changed before export.</p>
      </section>
      <section><h2>Sources and review</h2><p>Reviewed on <time dateTime="2026-12-01">December 1, 2026</time> against the official Discord help pages linked above. Check Discord’s current offer details before completing a Quest or redeeming Orbs. Discord Decoration is an independent image tool and is not affiliated with Discord.</p></section>
    </article></main><Footer />
  </div>;
}
