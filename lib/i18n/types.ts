import type { en } from "./en.ts";

// The shape both languages share. English is the reference: a text added there is missing in Spanish until it's written.

export type Texts = typeof en;
export type Slug = keyof Texts["cards"];
export type Step = { title: string; body: string };

/** A picture's description. The case page and the room print it under the picture, or the `caption` if there is one.
 *  `screenIn` says what language the screen is in, when it isn't the page's: that file has it and the other may not (ONLY_IN in check.ts). */
export type ShotText = { alt: string; caption?: string; screenIn?: string };

/** What the home page and the room say about a project. */
export type CardText = {
  kind: string;
  context: string;
  status: string;
  summary: string;
  /** the one result the Work chapter shows */
  highlight: { text: string; note?: string };
  /** the link's name, when it isn't its address */
  link?: string;
  image?: ShotText;
};

/** The case study. */
export type StoryText = {
  /** the 30-second version at the top; only facts stated elsewhere in the case */
  brief: { problem: string; built: string; result: string; note?: string };
  problem: string;
  built: Step[];
  decision?: Step;
  lesson?: string;
  results: string[];
  stack: string[];
  note?: string;
  tour?: { label: string; alt: string };
  /** `still` describes the frame shown before playing; `scenes` are what the video shows, in order */
  video?: { label: string; alt: string; still: string; scenes: string[]; note: string };
  gallery?: ShotText[];
};

/** Another language: everything the home page needs, and the pages already translated (TRANSLATED in locales.ts). */
export type Translation = Pick<Texts, "common" | "home" | "casePage"> & {
  cards: Record<Slug, CardText>;
  stories: Partial<Record<Slug, StoryText>>;
  ieee?: Texts["ieee"];
};
