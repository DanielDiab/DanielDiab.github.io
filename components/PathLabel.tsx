import { Fragment } from "react";

/** An address that may only wrap after a slash, never in the middle of a word. */
export default function PathLabel({ text }: { text: string }) {
  return <span className="path-label">{text.split("/").map((part, i) => <Fragment key={i}>{i > 0 && <>/<wbr /></>}{part}</Fragment>)}</span>;
}
