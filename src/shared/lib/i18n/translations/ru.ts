// src/shared/lib/i18n/translations/ru.ts

import type { TranslationSchema } from "../types";

export const ru = {
  nav: {
    kinland: "Кинляндия",
    home: "Главная",
    foxyboard: "Лисья Доска",
    media: "Медиа",
  },
  home: {
    welcome: "Добро пожаловать в моё личное пространство.",
    aboutMeButton: "Обо мне",
  },
  aboutMe: {
    header: "Немного информации обо мне",
    hello: "Я Мистер Кинако, или же просто Кинако.",
    names: "Ко мне также можно обращаться как к: Кино, Кина, Кинак, Лисёнок.",
    moreInfo:
      "В основном люблю играть в игры и смотреть ютуб. Ну и также слушать музыку, скорее даже обожаю. По жизни особо ничем не занимаюсь пока, только вот программированием интересуюсь немного, уже даже есть некоторое понимание в этом.",
    spoiler: "Моё сердце пока занято только одним человеком.",
  },
  media: {
    title: "Галерея Медиа",
  },
  footer: {
    license: "Лицензия MIT",
    sourceCode: "Исходный код",
    madeWith: "Сделано с лисьей любовью и манго🥭",
  },
  language: {
    ru: "Русский",
    en: "English",
  },
} satisfies TranslationSchema;
