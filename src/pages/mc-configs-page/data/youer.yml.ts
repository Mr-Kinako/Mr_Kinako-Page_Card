// src/pages/mc-configs-page/data/youer.yml.ts

import type { McConfigFileData } from "../mc-configs.types";

export const youerYmlConfig: McConfigFileData = {
  id: "youer-yml",
  fileName: "youer.yml",
  title: "Youer Config",
  summary:
    "Настройки гибридного ядра Youer: сохранение инвентаря, телепортация сущностей, лава и бекапы.",
  blocks: [
    {
      id: "youer-gameplay",
      title: "Геймплей и мир",
      subtitle: "KeepInventory, переходы в измерения и ограничения.",
      defaultOpen: false,
      entries: [
        {
          key: "keepinventory.global.enable",
          value: false,
          defaultValue: false,
          description: "Глобальное сохранение инвентаря и опыта при смерти.",
          status: "base",
        },
        {
          key: "anvilfix.maximumrepaircost",
          value: 40,
          defaultValue: 40,
          description: "Максимальная стоимость ремонта/зачарования на наковальне.",
          status: "base",
        },
        {
          key: "custom.entity_tp_end",
          value: true,
          defaultValue: true,
          description: "Разрешает сущностям проходить в Энд.",
          status: "base",
        },
        {
          key: "custom.entity_tp_nether",
          value: true,
          defaultValue: true,
          description: "Разрешает сущностям проходить в Незер.",
          status: "base",
        },
        {
          key: "custom.lava_speed.normal",
          value: 30,
          defaultValue: 30,
          description: "Скорость течения лавы в обычном мире.",
          status: "base",
        },
        {
          key: "custom.lava_speed.nether",
          value: 10,
          defaultValue: 10,
          description: "Скорость течения лавы в Незере.",
          status: "base",
        },
        {
          key: "custom.keepSpawnLoaded",
          value: true,
          defaultValue: true,
          description: "Держать чанки спавна загруженными.",
          status: "base",
        },
      ],
    },
    {
      id: "youer-backups",
      title: "Бекапы мира (из youer.yml)",
      subtitle: "Учтено, что бекапы настраиваются отдельно от дефолтов файла.",
      defaultOpen: false,
      entries: [
        {
          key: "backup_world.enable",
          value: false,
          defaultValue: false,
          description: "Встроенный автобекап мира в Youer.",
          status: "base",
        },
        {
          key: "backup_world.interval",
          value: 7200,
          defaultValue: 7200,
          description: "Интервал бекапов (в секундах).",
          status: "base",
        },
        {
          key: "backup_world.max_backups",
          value: 5,
          defaultValue: 5,
          description: "Максимальное число хранимых бекапов.",
          status: "base",
        },
        {
          key: "backup_world.use_zstd",
          value: true,
          defaultValue: true,
          description: "Сжимать архивы бекапов через zstd.",
          status: "base",
        },
      ],
    },
  ],
};
