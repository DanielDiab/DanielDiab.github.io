"use client";

import { useEffect } from "react";
import { profile } from "@/lib/content";
import { reloadOnce } from "@/lib/reload";

/** What a visitor sees if a whole page fails: who this is, how to reach me, and a way to try again. */
export default function ErrorPage({ error }: { error: Error }) {
  useEffect(() => { reloadOnce(error); }, [error]);
  return (
    <section className="case-hero field-indigo" style={{ minHeight: "100svh" }}>
      <h1 className="display">{profile.name}</h1>
      <div className="case-sub">
        <p>This page didn&apos;t load. Reload it, or write to me directly.</p>
        <div className="error-acts">
          <button type="button" className="btn" onClick={() => location.reload()}>Reload the page</button>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedin}>LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
