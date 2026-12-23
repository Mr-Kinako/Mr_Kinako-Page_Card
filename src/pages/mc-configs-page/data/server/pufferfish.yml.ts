// src/pages/mc-configs-page/data/server/pufferfish.yml.ts

import type { McConfigFileData } from "../../mc-configs.types";

export const pufferfishYmlConfig: McConfigFileData = {
  id: "pufferfish-yml",
  fileName: "pufferfish.yml",
  title: "Pufferfish Config",
  summary:
    "Оптимизации Pufferfish: асинхронный спавн, снаряды и кристаллы Края.",
  blocks: [
    {
      id: "pufferfish-perf",
      title: "Производительность и механики",
      subtitle: "Параметры, которые могут ощущаться в игре.",
      defaultOpen: false,
      entries: [
        {
          key: "tps-catchup",
          value: true,
          defaultValue: true,
          description: "Пытаться догонять пропущенные тики после просадок.",
          status: "base",
        },
        {
          key: "enable-async-mob-spawning",
          value: true,
          defaultValue: true,
          description: "Асинхронный расчёт спавна мобов.",
          status: "base",
        },
        {
          key: "allow-end-crystal-respawn",
          value: true,
          defaultValue: true,
          description: "Разрешать возрождение кристаллов Края.",
          status: "base",
        },
        {
          key: "enable-suffocation-optimization",
          value: true,
          defaultValue: true,
          description: "Оптимизация проверок удушья сущностей в блоках.",
          status: "base",
        },
        {
          key: "enable-books",
          value: true,
          defaultValue: true,
          description: "Разрешать чтение/использование книг.",
          status: "base",
        },
        {
          key: "inactive-goal-selector-throttle",
          value: false,
          defaultValue: false,
          description: "Урезать обновление целей у неактивных мобов.",
          status: "base",
        },
      ],
    },
  ],
};
