import PageLink from "@/components/PageLink";
import type { Locale } from "@/lib/i18n/locales";
import { profile } from "@/lib/content";

// A plain bar: two links, the wordmark centred, two links and the action.
export default function Nav({ locale }: { locale: Locale }) {
  return (
    <header className="bar">
      <nav className="bar-left" aria-label="Sections">
        <PageLink locale={locale} page="home" hash="#selected-work" className="ulink">Work</PageLink>
        <PageLink locale={locale} page="home" hash="#ask" className="ulink">What I do</PageLink>
      </nav>
      <PageLink locale={locale} page="home" className="wordmark">{profile.name}</PageLink>
      <nav className="bar-right" aria-label="More">
        <PageLink locale={locale} page="home" hash="#about" className="ulink">About</PageLink>
        <PageLink locale={locale} page="home" hash="#hello" className="ulink bar-cta">Contact</PageLink>
      </nav>
    </header>
  );
}
