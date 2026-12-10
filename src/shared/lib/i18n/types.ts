// src/shared/lib/i18n/types.tsx

export interface TranslationSchema {
  nav: {
    kinland: string;
    home: string;
    foxyboard: string;
    media: string;
  };
  home: {
    welcome: string;
    aboutMeButton: string;
  };
  aboutMe: {
    header: string;
    hello: string;
    names: string;
    moreInfo: string;
    spoiler: string;
  };
  media: {
    title: string;
  };
  footer: {
    license: string;
    sourceCode: string;
    madeWith: string;
  };
  language: {
    ru: string;
    en: string;
  };
}

export type Locale = "ru" | "en";
