// src/pages/mc-configs-page/data/server/bukkit.yml.ts

import type { McConfigFileData } from "../../mc-configs.types";

export const bukkitYmlConfig: McConfigFileData = {
  id: "bukkit-yml",
  fileName: "bukkit.yml",
  title: "Bukkit Config",
  summary:
    "Параметры ядра Bukkit/Spigot/Paper: доступ в Энд, лимиты спавна, интервалы автосохранения и сетевые ограничения.",
  blocks: [
    {
      id: "gameplay-and-messages",
      title: "Мир и сообщения",
      subtitle: "Доступ в измерения и текст при отключении сервера.",
      defaultOpen: false,
      entries: [
        {
          key: "settings.allow-end",
          value: true,
          defaultValue: true,
          description: "Разрешает переход игроков в измерение Энд.",
          status: "base",
        },
        {
          key: "settings.shutdown-message",
          value: "Server closed",
          defaultValue: "Server closed",
          description:
            "Сообщение, которое видят игроки при остановке или перезапуске сервера.",
          status: "base",
        },
      ],
    },
    {
      id: "spawn-limits",
      title: "Лимиты спавна",
      subtitle: "Максимум сущностей по категориям на игрока/мир.",
      defaultOpen: false,
      entries: [
        {
          key: "spawn-limits.monsters",
          value: 70,
          defaultValue: 70,
          description: "Лимит враждебных мобов.",
          status: "base",
        },
        {
          key: "spawn-limits.animals",
          value: 10,
          defaultValue: 10,
          description: "Лимит сухопутных пассивных животных.",
          status: "base",
        },
        {
          key: "spawn-limits.water-animals",
          value: 5,
          defaultValue: 5,
          description: "Лимит водных животных (кальмары, дельфины).",
          status: "base",
        },
        {
          key: "spawn-limits.water-ambient",
          value: 20,
          defaultValue: 20,
          description: "Лимит мелкой водной живности (тропические рыбы, лосось и т. п.).",
          status: "base",
        },
        {
          key: "spawn-limits.water-underground-creature",
          value: 5,
          defaultValue: 5,
          description: "Лимит подземных водных существ (светящиеся спруты).",
          status: "base",
        },
        {
          key: "spawn-limits.axolotls",
          value: 5,
          defaultValue: 5,
          description: "Лимит аксолотлей.",
          status: "base",
        },
        {
          key: "spawn-limits.ambient",
          value: 15,
          defaultValue: 15,
          description: "Лимит эмбиент-существ (летучие мыши).",
          status: "base",
        },
      ],
    },
    {
      id: "ticks-per",
      title: "Частота спавна и автосохранение",
      subtitle: "Интервалы в тиках между попытками спавна и сохранением мира.",
      defaultOpen: false,
      entries: [
        {
          key: "ticks-per.monster-spawns",
          value: 1,
          defaultValue: 1,
          description: "Интервал попыток спавна враждебных мобов (в тиках).",
          status: "base",
        },
        {
          key: "ticks-per.animal-spawns",
          value: 400,
          defaultValue: 400,
          description: "Интервал попыток спавна животных (в тиках).",
          status: "base",
        },
        {
          key: "ticks-per.water-spawns",
          value: 1,
          defaultValue: 1,
          description: "Интервал попыток спавна водных животных (в тиках).",
          status: "base",
        },
        {
          key: "ticks-per.water-ambient-spawns",
          value: 1,
          defaultValue: 1,
          description: "Интервал попыток спавна мелкой водной живности (в тиках).",
          status: "base",
        },
        {
          key: "ticks-per.water-underground-creature-spawns",
          value: 1,
          defaultValue: 1,
          description: "Интервал попыток спавна подземных водных существ (в тиках).",
          status: "base",
        },
        {
          key: "ticks-per.axolotl-spawns",
          value: 1,
          defaultValue: 1,
          description: "Интервал попыток спавна аксолотлей (в тиках).",
          status: "base",
        },
        {
          key: "ticks-per.ambient-spawns",
          value: 1,
          defaultValue: 1,
          description: "Интервал попыток спавна эмбиент-существ (в тиках).",
          status: "base",
        },
        {
          key: "ticks-per.autosave",
          value: 6000,
          defaultValue: 6000,
          description:
            "Период автосохранения мира в тиках (6000 тиков ≈ 5 минут, 0 — отключено).",
          status: "base",
        },
      ],
    },
    {
      id: "network-and-diagnostics",
      title: "Сеть и диагностика",
      subtitle: "Троттлинг подключений, список плагинов и предупреждения о нагрузке.",
      defaultOpen: false,
      entries: [
        {
          key: "settings.connection-throttle",
          value: 4000,
          defaultValue: 4000,
          description:
            "Задержка между повторными подключениями с одного IP (в мс, 0 — отключено).",
          status: "base",
        },
        {
          key: "settings.query-plugins",
          value: true,
          defaultValue: true,
          description:
            "Отдавать список плагинов в Query-ответе (для игроков обычно не критично).",
          status: "base",
        },
        {
          key: "settings.warn-on-overload",
          value: false,
          defaultValue: false,
          description: "Логировать предупреждения при падении TPS/перегрузке.",
          status: "base",
        },
        {
          key: "settings.use-map-color-cache",
          value: true,
          defaultValue: true,
          description: "Кэшировать цвета карт для ускорения рендера.",
          status: "base",
        },
      ],
    },
  ],
};
