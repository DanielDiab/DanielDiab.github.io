import CasePage from "@/components/pages/CasePage";
import { getContent } from "@/lib/content";
import { caseMetadata } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getContent("en").projects.map((p) => ({ slug: p.slug }));
export const generateMetadata = async ({ params }: Params) => caseMetadata("en", (await params).slug);

export default async function Page({ params }: Params) {
  return <CasePage locale="en" slug={(await params).slug} />;
}
