import { useI18n } from "@/i18n/index.jsx";

// discordfonts.art is a sister site owned by the same team. These are editorial
// links, not ads or paid placements, so they stay dofollow: Google's guidance
// says ordinary links need no rel qualification, and sponsored/nofollow would
// throw away the discovery + authority signal a cold-start domain needs.
// The rel values here are browser security only.
// URLs are deliberately parameter-free (no UTM): a new domain should spend its
// crawl budget on canonical pages rather than parameter variants. Attribution
// comes from the Umami event attributes below.
const TOOLS = {
  "sister-home": {
    href: "https://discordfonts.art",
    anchor: "DiscordFonts",
  },
  "ansi-timestamp": {
    href: "https://discordfonts.art/discord-timestamp-generator",
    anchor: "Discord Timestamp Generator",
  },
  "font-family-guides": {
    href: "https://discordfonts.art/discord-font-generator/gothic",
    anchor: "Per-family Unicode style guides",
  },
};

export function ExternalToolLink({ id, placement, className, children, ...rest }) {
  const tool = TOOLS[id];
  return (
    <a
      href={tool.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={`${tool.anchor} (opens an external site in a new tab)`}
      data-umami-event="external-tool-click"
      data-umami-event-target={id}
      data-umami-event-placement={placement}
      {...rest}
    >
      {children || tool.anchor}
    </a>
  );
}

// The English home page is the site's most crawled, highest-authority URL, so
// it carries the single brand anchor for discovery. Rendering it only in the
// English variant keeps the sitewide link count at one, avoids 19 locale
// copies and adds zero i18n keys. It sits at the very bottom of the page,
// clear of the hero, the main CTA and every ad slot.
export function SisterSiteNote() {
  const { lang } = useI18n();
  if (lang !== "en") return null;
  return (
    <section lang="en" className="mx-auto max-w-4xl px-6 pb-10">
      <p className="rounded-xl border border-border-faint bg-surface-overlay/50 px-6 py-4 text-sm text-text-secondary">
        <span className="font-semibold text-text-primary">Also from us: </span>
        <ExternalToolLink
          id="sister-home"
          placement="home-footer"
          className="font-semibold text-primary hover:underline"
        />
        {" — "}200+ Unicode text styles for Discord, with per-family guides, a
        Markdown &amp; ANSI helper and a Discord timestamp builder.
      </p>
    </section>
  );
}
