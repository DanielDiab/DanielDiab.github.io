import Document from "@/components/Document";
import { layoutMetadata } from "@/lib/site";

export { viewport } from "@/lib/site";
export const metadata = layoutMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
