// src/shared/lib/i18n/translations/en.ts

import type { TranslationSchema } from "../types";

export const en = {
  nav: {
    kinland: "Kinland",
    home: "Home",
    foxyboard: "Foxy Board",
    media: "Media",
  },
  home: {
    welcome: "Welcome to my personal space.",
    aboutMeButton: "About Me",
  },
  aboutMe: {
    header: "A little bit about me",
    hello: "I'm Mr. Kinako, or just Kinako.",
    names: "You can also call me: Kino, Kina, Kinak, Little Fox.",
    moreInfo:
      "I mostly love playing games and watching YouTube. And also listening to music, or rather I adore it. I don't really do much in life yet, just a little interested in programming, already have some understanding of it.",
    spoiler: "My heart is currently occupied by only one person.",
  },
  media: {
    title: "Media Gallery",
  },
  footer: {
    license: "MIT License",
    sourceCode: "Source code",
    madeWith: "Made with foxy love and mango🥭",
  },
  language: {
    ru: "Русский",
    en: "English",
  },
} satisfies TranslationSchema;
