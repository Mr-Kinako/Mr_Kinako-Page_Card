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
  commandLine: {
    placeholder: string;
    expand: string;
    minimize: string;
    fullscreenUnavailable: string;
    close: string;
    unknown: string;
    systemError: string;
  };
  commands: {
    help: { description: string };
    info: { description: string };
    clear: { description: string };
    update: { description: string };
    theme: { description: string };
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
