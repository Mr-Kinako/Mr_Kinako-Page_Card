// src/pages/mc-configs-page/data/server/paper-global.yml.ts

import type { McConfigFileData } from "../../mc-configs.types";

export const paperGlobalYmlConfig: McConfigFileData = {
  id: "paper-global-yml",
  fileName: "paper-global.yml",
  title: "Paper Global Config",
  summary:
    "Глобальные настройки Paper: коллизии, загрузка чанков, лимиты книг и команд.",
  blocks: [
    {
      id: "paper-global-gameplay",
      title: "Игровые ограничения",
      subtitle: "Коллизии, книги и поведение команд.",
      defaultOpen: false,
      entries: [
        {
          key: "collisions.enable-player-collisions",
          value: true,
          defaultValue: true,
          description: "Включает столкновения между игроками.",
          status: "base",
        },
        {
          key: "commands.time-command-affects-all-worlds",
          value: false,
          defaultValue: false,
          description: "Влияет ли команда /time на все миры сразу.",
          status: "base",
        },
        {
          key: "item-validation.book.page",
          value: 16384,
          defaultValue: 16384,
          description: "Лимит размера текста одной страницы книги.",
          status: "base",
        },
        {
          key: "chunk-loading-basic.player-max-chunk-send-rate",
          value: 75.0,
          defaultValue: 75.0,
          description: "Максимальная скорость отправки чанков игроку.",
          status: "base",
        },
      ],
    },
  ],
};
