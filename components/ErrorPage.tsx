"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { FAILURE, failedLocale } from "@/lib/i18n/failure";
import { profile } from "@/lib/profile";
import { reloadOnce } from "@/lib/reload";

/** What a visitor sees if a whole page fails: who this is, how to reach me, and a way to try again. */
export default function ErrorPage({ error }: { error: Error }) {
  useEffect(() => { reloadOnce(error); }, [error]);
  const t = FAILURE[failedLocale(usePathname())];
  return (
    <section className="case-hero field-indigo" style={{ minHeight: "100svh" }}>
      <h1 className="display">{profile.name}</h1>
      <div className="case-sub">
        <p>{t.lead}</p>
        <div className="error-acts">
          <button type="button" className="btn" onClick={() => location.reload()}>{t.reload}</button>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedin}>LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
