// src/pages/mc-configs-page/data/server/paper-world-defaults.yml.ts

import type { McConfigFileData } from "../../mc-configs.types";

export const paperWorldDefaultsYmlConfig: McConfigFileData = {
  id: "paper-world-defaults-yml",
  fileName: "paper-world-defaults.yml",
  title: "Paper World Defaults",
  summary:
    "Параметры миров Paper по умолчанию: анти-X-Ray, коллизии, мобы, воронки и редстоун.",
  blocks: [
    {
      id: "paper-world-core",
      title: "Мир, античит и сущности",
      subtitle: "Основные отличия от ваниллы.",
      defaultOpen: false,
      entries: [
        {
          key: "anticheat.anti-xray.enabled",
          value: false,
          defaultValue: false,
          description: "Включает скрытие руд от X-Ray на уровне пакетов.",
          status: "base",
        },
        {
          key: "collisions.max-entity-collisions",
          value: 8,
          defaultValue: 8,
          description: "Максимум столкновений сущностей за тик (влияет на фермы/давку).",
          status: "base",
        },
        {
          key: "collisions.allow-player-cramming-damage",
          value: false,
          defaultValue: false,
          description: "Наносит ли давка урон игрокам.",
          status: "base",
        },
        {
          key: "entities.behavior.phantoms-only-attack-insomniacs",
          value: true,
          defaultValue: true,
          description: "Атакуют ли фантомы только не спавших игроков.",
          status: "base",
        },
        {
          key: "entities.spawning.per-player-mob-spawns",
          value: true,
          defaultValue: true,
          description: "Индивидуальные лимиты спавна мобов на игрока.",
          status: "base",
        },
        {
          key: "environment.locate-structures-outside-world-border",
          value: false,
          defaultValue: false,
          description: "Искать ли структуры за пределами границы мира.",
          status: "base",
        },
        {
          key: "misc.redstone-implementation",
          value: "VANILLA",
          defaultValue: "VANILLA",
          description: "Реализация редстоуна.",
          status: "base",
        },
        {
          key: "fixes.split-overstacked-loot",
          value: true,
          defaultValue: true,
          description: "Разделяет переполненный лут при выпадении.",
          status: "base",
        },
      ],
    },
  ],
};
