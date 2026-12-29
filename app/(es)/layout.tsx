import Document from "@/components/Document";
import { layoutMetadata } from "@/lib/site";

export { viewport } from "@/lib/site";
export const metadata = layoutMetadata("es");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document locale="es">{children}</Document>;
}
