// src/pages/mc-configs-page/data/server/spigot.yml.ts

import type { McConfigFileData } from "../../mc-configs.types";

export const spigotYmlConfig: McConfigFileData = {
  id: "spigot-yml",
  fileName: "spigot.yml",
  title: "Spigot Config",
  summary:
    "Базовые настройки Spigot: воронки, рост культур, радиусы активации и отслеживания сущностей.",
  blocks: [
    {
      id: "spigot-world",
      title: "Мир и механики",
      subtitle: "Воронки, рост растений, TNT и деспавн.",
      defaultOpen: false,
      entries: [
        {
          key: "world-settings.default.hopper-amount",
          value: 1,
          defaultValue: 1,
          description: "Количество предметов, перемещаемых воронкой за операцию.",
          status: "base",
        },
        {
          key: "world-settings.default.ticks-per.hopper-transfer",
          value: 8,
          defaultValue: 8,
          description: "Задержка между переносами предметов воронкой (в тиках).",
          status: "base",
        },
        {
          key: "world-settings.default.max-tnt-per-tick",
          value: 100,
          defaultValue: 100,
          description: "Максимум взрывов TNT за один тик.",
          status: "base",
        },
        {
          key: "world-settings.default.mob-spawn-range",
          value: 8,
          defaultValue: 8,
          description: "Радиус спавна мобов вокруг игрока (в чанках).",
          status: "base",
        },
        {
          key: "world-settings.default.item-despawn-rate",
          value: 6000,
          defaultValue: 6000,
          description: "Время жизни выброшенных предметов на земле (в тиках).",
          status: "base",
        },
        {
          key: "world-settings.default.nerf-spawner-mobs",
          value: false,
          defaultValue: false,
          description: "Отключает ИИ у мобов из спавнеров (влияет на фермы).",
          status: "base",
        },
        {
          key: "world-settings.default.merge-radius.item",
          value: 0.5,
          defaultValue: 0.5,
          description: "Радиус объединения лежащих предметов в стаки.",
          status: "base",
        },
        {
          key: "world-settings.default.merge-radius.exp",
          value: -1.0,
          defaultValue: -1.0,
          description: "Радиус объединения сфер опыта (-1 отключает).",
          status: "base",
        },
      ],
    },
    {
      id: "spigot-activation",
      title: "Радиусы сущностей",
      subtitle: "Активация ИИ и дистанция отслеживания.",
      defaultOpen: false,
      entries: [
        {
          key: "world-settings.default.entity-activation-range.animals",
          value: 32,
          defaultValue: 32,
          description: "Дистанция активации животных (в блоках).",
          status: "base",
        },
        {
          key: "world-settings.default.entity-activation-range.monsters",
          value: 32,
          defaultValue: 32,
          description: "Дистанция активации мобов (в блоках).",
          status: "base",
        },
        {
          key: "world-settings.default.entity-activation-range.villagers",
          value: 32,
          defaultValue: 32,
          description: "Дистанция активации жителей (в блоках).",
          status: "base",
        },
        {
          key: "world-settings.default.entity-tracking-range.players",
          value: 128,
          defaultValue: 128,
          description: "Дистанция синхронизации игроков (в блоках).",
          status: "base",
        },
      ],
    },
  ],
};
