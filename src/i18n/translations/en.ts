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
  commandLine: {
    placeholder: "Type a command (-help)...",
    expand: "Expand",
    minimize: "Minimize",
    fullscreenUnavailable: "Fullscreen mode unavailable (waiting for move implementation)",
    close: "Close",
    unknown: 'Command "{{command}}" not found. Type -help for a list of available commands.',
    systemError: '[System Error] An internal error occurred while executing command "{{command}}".',
  },
  commands: {
    help: { description: "Display information about commands and description" },
    info: { description: "Information about kinako.sh console and version" },
    clear: { description: "Clear console output buffer" },
    update: { description: "Information about the latest update" },
    theme: { description: "Switch and customize color themes" },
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
