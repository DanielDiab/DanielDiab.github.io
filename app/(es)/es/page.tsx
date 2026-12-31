import HomePage from "@/components/pages/HomePage";
import { homeMetadata } from "@/lib/site";

export const metadata = homeMetadata("es");

export default function Page() {
  return <HomePage locale="es" />;
}
