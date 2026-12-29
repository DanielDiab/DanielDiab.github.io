import PageLink from "@/components/PageLink";
import type { Locale } from "@/lib/i18n/locales";
import { profile } from "@/lib/content";

export default function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="field-indigo">
      <PageLink locale={locale} page="home" className="closing display">{profile.name}<span className="sr">, go to the home page</span></PageLink>
      <div className="foot-row">
        <span>{profile.fullName}, {profile.location}</span>
        <span>Built with Next.js, deployed on GitHub Pages. <a href={profile.github}>Source on GitHub</a></span>
      </div>
    </footer>
  );
}
