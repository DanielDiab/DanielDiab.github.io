import LangSwitch from "@/components/LangSwitch";
import PageLink from "@/components/PageLink";
import type { Locale, PageId } from "@/lib/i18n/locales";
import { getContent } from "@/lib/content";
import { profile } from "@/lib/profile";

// A plain bar: two links, the wordmark centred, two links and the language.
export default function Nav({ locale, page }: { locale: Locale; page: PageId }) {
  const { nav: t, language } = getContent(locale).t.common;
  return (
    <header className="bar">
      <nav className="bar-left" aria-label={t.label}>
        <PageLink locale={locale} page="home" hash="#selected-work" className="ulink">{t.work}</PageLink>
        <PageLink locale={locale} page="home" hash="#ask" className="ulink">{t.ask}</PageLink>
      </nav>
      <PageLink locale={locale} page="home" className="wordmark">{profile.name}</PageLink>
      <nav className="bar-right" aria-label={t.more}>
        <PageLink locale={locale} page="home" hash="#about" className="ulink">{t.about}</PageLink>
        <PageLink locale={locale} page="home" hash="#hello" className="ulink bar-cta">{t.contact}</PageLink>
        <LangSwitch locale={locale} page={page} t={language} />
      </nav>
    </header>
  );
}
