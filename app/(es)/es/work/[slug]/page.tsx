import CasePage from "@/components/pages/CasePage";
import { getContent } from "@/lib/content";
import { existsIn } from "@/lib/i18n/locales";
import { caseMetadata } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

// Only the cases with a Spanish version. The rest are linked in English.
export const dynamicParams = false;
export const generateStaticParams = () => getContent("es").projects.filter((p) => existsIn("es", p.page)).map((p) => ({ slug: p.slug }));
export const generateMetadata = async ({ params }: Params) => caseMetadata("es", (await params).slug);

export default async function Page({ params }: Params) {
  return <CasePage locale="es" slug={(await params).slug} />;
}
