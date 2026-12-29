import CasePage, { caseMetadata } from "@/components/pages/CasePage";
import { projects } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export const generateMetadata = async ({ params }: Params) => caseMetadata("en", (await params).slug);

export default async function Page({ params }: Params) {
  return <CasePage locale="en" slug={(await params).slug} />;
}
