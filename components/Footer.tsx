import PageLink from "@/components/PageLink";
import type { Locale } from "@/lib/i18n/locales";
import { getContent } from "@/lib/content";
import { profile } from "@/lib/profile";

export default function Footer({ locale }: { locale: Locale }) {
  const t = getContent(locale).t.common.footer;
  return (
    <footer className="field-indigo">
      <PageLink locale={locale} page="home" className="closing display">{profile.name}<span className="sr">{t.home}</span></PageLink>
      <div className="foot-row">
        <span>{profile.fullName}, {profile.location}</span>
        <span>{t.built} <a href={profile.github}>{t.source}</a></span>
      </div>
    </footer>
  );
}
