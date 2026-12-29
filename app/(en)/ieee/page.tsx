import ChapterPage from "@/components/pages/ChapterPage";
import { chapterMetadata } from "@/lib/site";

export const metadata = chapterMetadata("en");

export default function Page() {
  return <ChapterPage locale="en" />;
}
