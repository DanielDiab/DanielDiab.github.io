import ChapterPage, { chapterMetadata } from "@/components/pages/ChapterPage";

export const metadata = chapterMetadata("en");

export default function Page() {
  return <ChapterPage locale="en" />;
}
