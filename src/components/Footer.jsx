import { SITE_NAME } from "@/seo/schema.js";
import { memo } from "preact/compat";
import { Icons } from "./icons.jsx";
import { useI18n } from "@/i18n/index.jsx";

const Footer = ({ showFeaturedBadge = false }) => {
  const currentYear = new Date().getFullYear();
  const { t, lang } = useI18n();

  // Store hrefs + translation keys; render via t() so the language switch is live.
  const footerSections = {
    "Discord Tools": [
      { key: "footer.discordTools.avatarGallery", descKey: "footer.discordTools.avatarGalleryDesc", href: "/discord_avatar/" },
      { key: "footer.discordTools.decoGallery", descKey: "footer.discordTools.decoGalleryDesc", href: "/discord_avatar_decoration/" },
      { key: "footer.discordTools.fonts", descKey: "footer.discordTools.fontsDesc", href: "/discord_front/" },
      { key: "footer.discordTools.coloredText", descKey: "footer.discordTools.coloredTextDesc", href: "/discord-colored-text/" },
      { key: "footer.discordTools.ansiCodes", descKey: "footer.discordTools.ansiCodesDesc", href: "/discord-ansi-color-codes/" },
    ],
    Resources: [
      { key: "footer.resources.faq", descKey: "footer.resources.faqDesc", href: "/faq/" },
      { key: "footer.resources.howToUse", descKey: "footer.resources.howToUseDesc", href: "/how-to-use/" },
      { key: "footer.resources.profileTips", descKey: "footer.resources.profileTipsDesc", href: "/discord-profile-tips/" },
    ],
    Legal: [
      { key: "footer.legal.tos", descKey: "footer.legal.tosDesc", href: "/terms-of-service/" },
      { key: "footer.legal.privacy", descKey: "footer.legal.privacyDesc", href: "/privacy-policy/" },
      { key: "footer.legal.cookies", descKey: "footer.legal.cookiesDesc", href: "/cookies-policy/" },
    ],
    "About Us": [
      { key: "footer.about.about", descKey: "footer.about.aboutDesc", href: "/about-us/" },
      { key: "footer.about.contact", descKey: "footer.about.contactDesc", href: "/contact-support/" },
    ],
  };

  const socialLinks = [
    { name: "GitHub", href: "https://github.com/willard-yuan/discord-decoration", icon: "github", color: "text-text-secondary hover:text-text-primary" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-surface-overlay via-surface-high to-surface-higher overflow-hidden">
      {/* 顶部色调衔接层 - 从 surface-high 起手，与 Testimonials 底边同色；不再用深色压边遮盖 */}
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-surface-high via-surface-high/70 to-transparent z-[1] pointer-events-none" />

      {/* 衔接光晕（下半）- Testimonials 底部光晕的镜像，两者拼合成完整光晕 */}
      <div
        className="absolute top-0 left-0 right-0 h-80 z-[2] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 56% 100% at 50% 0%, rgba(88,101,242,0.16) 0%, rgba(139,92,246,0.09) 26%, rgba(88,101,242,0.025) 52%, rgba(88,101,242,0) 100%)",
        }}
      />
      
      {/* 顶部动态光效 - 增强过渡效果 */}
      <div className="absolute top-0 left-0 right-0 h-40 z-[0] opacity-25">
        <div className="absolute top-0 left-1/4 w-40 h-40 bg-primary/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-8 right-1/3 w-32 h-32 bg-purple-400/12 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '9s', animationDelay: '1.5s' }} />
        <div className="absolute top-4 left-1/2 w-36 h-36 bg-pink-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '3s' }} />
        <div className="absolute top-12 right-1/4 w-28 h-28 bg-blue-400/8 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '11s', animationDelay: '1s' }} />
      </div>

      {/* 背景动画元素 */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-pink-400/25 rounded-full blur-xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
      </div>

      {/* Background with matching Hero gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-surface-high via-surface-higher to-surface-overlay">
        <div className="absolute inset-0 bg-gradient-to-t from-surface-overlay/80 via-surface-high/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5" />
      </div>

      {/* Animated background elements matching Hero */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0s' }} />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-pink-500/3 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '3s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        {/* SEO-rich description */}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-text-primary ginto mb-4">
            <span className="bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent">
              {t("footer.seoTitle")}
            </span>
          </h2>
          <p className="text-text-secondary max-w-4xl mx-auto leading-relaxed">
            {t("footer.seoDesc")}
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-4 text-sm text-text-muted">
            <span className="px-3 py-1 rounded-full bg-surface-highest/50 border border-border-light">{t("footer.tag1")}</span>
            <span className="px-3 py-1 rounded-full bg-surface-highest/50 border border-border-light">{t("footer.tag2")}</span>
            <span className="px-3 py-1 rounded-full bg-surface-highest/50 border border-border-light">{t("footer.tag3")}</span>
            <span className="px-3 py-1 rounded-full bg-surface-highest/50 border border-border-light">{t("footer.tag4")}</span>
          </div>
        </div>

        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mb-12">
          {/* Discord Tools */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-primary ginto mb-6">
              <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                {t("footer.discordTools")}
              </span>
            </h3>
            <ul className="space-y-3">
              {footerSections["Discord Tools"].map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="group flex flex-col space-y-1 text-text-secondary hover:text-text-primary transition-colors duration-200"
                    title={t(item.descKey)}
                  >
                    <span className="font-medium group-hover:text-primary transition-colors">{t(item.key)}</span>
                    <span className="text-sm text-text-muted group-hover:text-text-secondary transition-colors">
                      {t(item.descKey)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-primary ginto mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {t("footer.resources")}
              </span>
            </h3>
            <ul className="space-y-3">
              {footerSections.Resources.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="group flex flex-col space-y-1 text-text-secondary hover:text-text-primary transition-colors duration-200"
                    title={t(item.descKey)}
                  >
                    <span className="font-medium group-hover:text-purple-400 transition-colors">{t(item.key)}</span>
                    <span className="text-sm text-text-muted group-hover:text-text-secondary transition-colors">
                      {t(item.descKey)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-primary ginto mb-6">
              <span className="bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent">
                {t("footer.legal")}
              </span>
            </h3>
            <ul className="space-y-3">
              {footerSections.Legal.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="group flex flex-col space-y-1 text-text-secondary hover:text-text-primary transition-colors duration-200"
                    title={t(item.descKey)}
                  >
                    <span className="font-medium group-hover:text-pink-400 transition-colors">{t(item.key)}</span>
                    <span className="text-sm text-text-muted group-hover:text-text-secondary transition-colors">
                      {t(item.descKey)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About Us */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-primary ginto mb-6">
              <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                {t("footer.about")}
              </span>
            </h3>
            <ul className="space-y-3">
              {footerSections["About Us"].map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="group flex flex-col space-y-1 text-text-secondary hover:text-text-primary transition-colors duration-200"
                    title={t(item.descKey)}
                  >
                    <span className="font-medium group-hover:text-orange-400 transition-colors">{t(item.key)}</span>
                    <span className="text-sm text-text-muted group-hover:text-text-secondary transition-colors">
                      {t(item.descKey)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom section */}
        <div className="border-t border-border-faint/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Logo and description */}
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
              <div className="text-xl font-bold ginto">
                <span className="bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {SITE_NAME}
                </span>
              </div>
              <div className="hidden md:block w-px h-6 bg-border-faint/30" />
              <p className="text-sm text-text-muted text-center md:text-left">
                {t("footer.tagline")}
              </p>
            </div>

            {/* Copyright */}
            <div className="text-sm text-text-muted text-center md:text-right">
              <p>{t("footer.copyright", { year: currentYear })}</p>
              <p className="mt-1">
                {t("footer.madeWith")}
              </p>
              <p className="mt-1 text-xs">
                {t("footer.notAffiliated")}
              </p>
            </div>
          </div>

          {/* Featured badges - English home page only. Following the SisterSiteNote
              convention: nofollow outbound links, no 19 locale copies. Both badges
              ship their own card background, so keep them bare and align them on a
              single row (vertically centered). PeerPush has no official dark badge;
              invert + hue-rotate(180deg) turns its light card dark while keeping the
              brand purple (a plain invert would turn it acid green). */}
          {showFeaturedBadge && lang === "en" && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <span className="hidden sm:block h-px w-40 bg-gradient-to-r from-transparent to-border-normal" aria-hidden="true" />
              <div className="flex items-center justify-center gap-4">
                <a
                  href="https://twelve.tools"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label="Featured on Twelve Tools (opens in a new tab)"
                  className="group inline-flex shrink-0 rounded-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary/60"
                >
                  <img
                    src="https://twelve.tools/badge2-dark.svg"
                    alt="Featured on Twelve Tools"
                    width="100"
                    height="30"
                    decoding="async"
                    className="block w-[100px] h-[30px] opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                  />
                </a>
                <a
                  href="https://peerpush.com/p/discord-decorations"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label="Discord Decorations on PeerPush (opens in a new tab)"
                  className="group inline-flex shrink-0 rounded-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary/60"
                >
                  <img
                    src="https://peerpush.com/p/discord-decorations/badge.png"
                    alt="Discord Decorations on PeerPush"
                    width="100"
                    height="30"
                    decoding="async"
                    style={{ filter: "invert(1) hue-rotate(180deg)" }}
                    className="block w-[100px] h-[30px] object-contain"
                  />
                </a>
              </div>
              <span className="hidden sm:block h-px w-40 bg-gradient-to-l from-transparent to-border-normal" aria-hidden="true" />
            </div>
          )}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-base-lower to-transparent" />
    </footer>
  );
};

export default memo(Footer);
