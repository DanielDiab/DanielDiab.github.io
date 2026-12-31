// Who Daniel is, in facts that read the same in every language.
export const profile = {
  name: "Daniel Diab",
  fullName: "Daniel Felipe Diab González",
  location: "Bogotá, Colombia",
  timezone: "UTC−5",
  email: "diabgonzalez9@gmail.com",
  github: "https://github.com/DanielDiab",
  githubUser: "DanielDiab",
  linkedin: "https://www.linkedin.com/in/daniel-felipe-diab-gonzalez/",
  // the PDF lives in public/; the hero, header, phone menu and contact link to it. It exists in English only.
  resume: "/Daniel_Diab_Resume.pdf",
};

/** The IEEE student chapter Daniel leads. */
export const CHAPTER_NAME = "IEEE Computer Society Uniandes";

export const mailto = (subject: string) => `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;
