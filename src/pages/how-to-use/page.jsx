import Navbar from "@/components/Navbar.jsx";
import Footer from "@/components/Footer.jsx";
import Breadcrumb from "@/components/Breadcrumb.jsx";
import { DECORATION_STEPS } from "@/seo/decoration-guide.js";
import "../guides/guide.css";

const details = [
  <><p>The <a href="/#profile-preview">avatar composer</a> includes {__CATALOG_AVATARS__} preset avatars. Use its upload button for your own image. Choose a face or design with room around the edges so the decoration remains visible.</p><p>Prefer a ready-made starting point? Browse <a href="/decorations/ideas/">curated avatar and decoration pairings</a>.</p></>,
  <><p>Search the composer by decoration name, or explore the <a href="/discord_avatar_decoration/">full decoration gallery</a> with {__CATALOG_DECORATIONS__} unique decorations. In the gallery, open a preview and select <strong>Use This Decoration → Pick Avatar</strong> to continue with an avatar.</p><p>For a complete preset, try <a href="/decorations/cat-ears/">cat-ear pairings</a> or <a href="/decorations/cute/">cute pairings</a>. <strong>Use this pairing</strong> opens both selections in the composer; you can then upload your own avatar.</p></>,
  <><p>The preview shows a composed image, not an unlocked item in your Discord account. Check that the frame does not obscure your face and that the design remains recognizable at a small size.</p><p>The current composer lets you change the avatar and decoration. It does not include frame positioning, hue, saturation or animation-speed controls.</p></>,
  <><p>Wait for the generated preview before choosing an export. Image generation runs in your browser and can take longer on a mobile device or for an animated upload.</p><p><strong>Save Animated GIF</strong> downloads the composed animation. <strong>Extract still image</strong> passes the generated image to the <a href="/gif-extractor/">GIF Frame Extractor</a>; choose <strong>Extract Frames</strong>, then click the frame you want to save as a PNG.</p><p>A still PNG contains one moment of the animation. It is a finished avatar image, not a separate native decoration.</p></>,
  <><p>On desktop, open <strong>User Settings → Profiles → Change Avatar</strong>. On mobile, open your profile and choose <strong>Edit Profile</strong>. Use the downloaded file as your avatar, check the crop, and save.</p><p>Discord may crop the result into a circle. Keep important details within that area. If you cannot use an animated avatar, export a still PNG instead. See Discord’s <a href="https://support.discord.com/hc/en-us/articles/4403147417623-Custom-Profiles">Custom Profiles instructions</a> for current account requirements.</p></>,
];

export default function HowToUse() {
  return <div className="min-h-screen bg-surface-overlay">
    <Navbar /><Breadcrumb title="How to Use" />
    <main className="decoration-guide">
      <h1>How to Make and Use a Decorated Discord Avatar</h1>
      <p>Choose an avatar and frame, preview the combination, then export a GIF or a still PNG. This guide follows the buttons in the free Discord Decoration composer.</p>
      <p className="guide-note">This creates an avatar image. It does not add an item to Discord’s <strong>Change Decoration</strong> menu or unlock Nitro. For official reward options, read <a href="/blog/discord-avatar-decorations/">how to get free Discord avatar decorations</a>.</p>
      <nav aria-label="Guide steps">{DECORATION_STEPS.map((step, i) => <a key={step.name} href={`#step${i + 1}`}>{i + 1}. {step.name}</a>)}</nav>
      {DECORATION_STEPS.map((step, i) => <section key={step.name} id={`step${i + 1}`}>
        <h2>{i + 1}. {step.name}</h2><p>{step.text}</p>{details[i]}
      </section>)}
      <section><h2>Having trouble with the result?</h2>
        <ul><li><strong>The GIF does not animate on Discord:</strong> check whether your account supports animated avatars. Saving a GIF here does not unlock that feature.</li>
          <li><strong>The frame looks cut off:</strong> check Discord’s crop preview and try a pairing with more space around the face.</li>
          <li><strong>You need a PNG:</strong> use Extract still image after generation, then download an extracted frame.</li>
          <li><strong>Generation fails:</strong> retry with a smaller or still avatar image and keep the tab open while it processes.</li></ul>
        <a className="guide-cta" href="/?decoration=cat_ears&avatar=wumpus_1.png#profile-preview">Try a cat-ear avatar pairing</a>
      </section>
    </main><Footer />
  </div>;
}
