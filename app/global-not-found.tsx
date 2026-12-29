import type { Metadata } from "next";
import Document from "@/components/Document";
import KeepRef from "@/components/KeepRef";
import Nav from "@/components/Nav";
import PageLink from "@/components/PageLink";
import { pathIn } from "@/lib/i18n/locales";
import { layoutMetadata } from "@/lib/site";

// GitHub Pages serves this one page for every missing address, in either language.
export { viewport } from "@/lib/site";
export const metadata: Metadata = { ...layoutMetadata("en"), title: "Page not found, página no encontrada | Daniel Diab" };

export default function NotFound() {
  return (
    <Document locale="en">
      <KeepRef>
      <Nav locale="en" page="home" />
      <section className="case-hero field-indigo" style={{ minHeight: "80svh" }}>
        <h1 className="display">Not in the corpus</h1>
        <div className="case-sub">
          <div>
            <p>There is no page at this address, and I won&apos;t make one up. The work is one click away.</p>
            <p lang="es" style={{ marginTop: "1em" }}>En esta dirección no hay ninguna página. <a href={pathIn("es", "home")} hrefLang="es">Ir al inicio en español</a>.</p>
          </div>
          <div><PageLink locale="en" page="home" hash="#work" className="btn btn-ink">See the work</PageLink></div>
        </div>
      </section>
      </KeepRef>
    </Document>
  );
}
