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
  commandLine: {
    placeholder: "Введите команду (-help)...",
    expand: "Развернуть",
    minimize: "Свернуть",
    fullscreenUnavailable: "Полноэкранный режим недоступен (ожидает реализации перемещения)",
    close: "Закрыть",
    unknown: 'Команда "{{command}}" не найдена. Введите -help для списка доступных команд.',
    systemError: '[System Error] Произошел внутренний сбой при выполнении команды "{{command}}".',
  },
  commands: {
    help: { description: "Вывод информации о командах и описание" },
    info: { description: "Информация о консоли kinako.sh и версия" },
    clear: { description: "Очистка буфера вывода консоли" },
    update: { description: "Информация о последнем обновлении" },
    theme: { description: "Переключение и настройка цветовых тем" },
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
