/** The mark after a link to a page that only exists in English. Nothing on a page that exists in this language. */
export default function InEnglish({ when, label }: { when: boolean; label: string }) {
  return when ? <span className="in-en"> ({label})</span> : null;
}
