// src/pages/mc-configs-page/data/server/server.properties.ts

import type { McConfigFileData } from "../../mc-configs.types";

export const serverPropertiesConfig: McConfigFileData = {
  id: "server-properties",
  fileName: "server.properties",
  title: "Server Properties",
  summary:
    "Основные настройки Minecraft сервера (сгенерировано на базе шаблона от 18.12.2026).",
  blocks: [
    {
      id: "network-and-access",
      title: "Сеть и доступ",
      subtitle: "Лимиты игроков, авторизация, белый список и сетевые параметры.",
      defaultOpen: true,
      entries: [
        {
          key: "server-name",
          value: "Kinland-II\\: Era of Settlements",
          defaultValue: "Unknown Server",
          description: "Отображаемое имя сервера в служебных метаданных.",
          status: "fresh",
        },
        {
          key: "motd",
          value: "Season - Kinland-II\: Эпоха Поселений",
          defaultValue: "A Minecraft Server",
          description: "Сообщение дня, видимое в списке серверов клиента.",
          status: "fresh",
        },
        {
          key: "max-players",
          value: 369,
          defaultValue: 20,
          description: "Максимальное число одновременно подключённых игроков.",
          status: "aged",
        },
        {
          key: "online-mode",
          value: false,
          defaultValue: true,
          description:
            "Проверять лицензионные аккаунты через сессии Mojang. Отключать только за надёжным proxy с auth.",
          status: "aged",
        },
        {
          key: "prevent-proxy-connections",
          value: false,
          defaultValue: false,
          description:
            "Блокировать подключения, если IP/ASN игрока отличается от сессии Mojang.",
          status: "base",
        },
        {
          key: "accepts-transfers",
          value: false,
          defaultValue: false,
          description:
            "Разрешать приём игроков, перенаправленных с другого сервера пакетом transfer.",
          status: "base",
        },
        {
          key: "white-list",
          value: true,
          defaultValue: false,
          description: "Включает проверку доступа по белому списку (whitelist.json).",
          status: "aged",
        },
        {
          key: "enforce-whitelist",
          value: false,
          defaultValue: false,
          description:
            "Принудительно кикать игроков, удалённых из белого списка во время работы сервера.",
          status: "base",
        },
        {
          key: "hide-online-players",
          value: true,
          defaultValue: false,
          description:
            "Скрывать список игроков при запросе статуса сервера клиентом.",
          status: "aged",
        },
        {
          key: "enable-status",
          value: true,
          defaultValue: true,
          description:
            "Отвечать на пинг-запросы статуса в списке серверов (если false, клиенты видят сервер как офлайн).",
          status: "base",
        },
        {
          key: "network-compression-threshold",
          value: 512,
          defaultValue: 256,
          description:
            "Порог размера пакета в байтах для сжатия (-1 отключает сжатие, 0 сжимает всё).",
          status: "aged",
        },
        {
          key: "use-native-transport",
          value: true,
          defaultValue: true,
          description:
            "Использовать нативный транспорт Linux (epoll) для оптимизации сетевого ввода-вывода.",
          status: "base",
        },
      ],
    },
    {
      id: "gameplay-and-rules",
      title: "Игровой процесс и правила",
      subtitle: "Режим игры, сложность, PvP, права и ограничения игроков.",
      defaultOpen: false,
      entries: [
        {
          key: "gamemode",
          value: "survival",
          defaultValue: "survival",
          description:
            "Режим игры по умолчанию (survival, creative, adventure, spectator).",
          status: "base",
        },
        {
          key: "force-gamemode",
          value: false,
          defaultValue: false,
          description:
            "Принудительно переводить игрока в gamemode по умолчанию при каждом входе.",
          status: "base",
        },
        {
          key: "difficulty",
          value: "hard",
          defaultValue: "easy",
          description: "Сложность мира (peaceful, easy, normal, hard).",
          status: "aged",
        },
        {
          key: "hardcore",
          value: false,
          defaultValue: false,
          description:
            "Хардкорный режим: сложность фиксируется на hard, при смерти — бан/спектатор.",
          status: "base",
        },
        {
          key: "pvp",
          value: true,
          defaultValue: true,
          description: "Разрешить урон между игроками.",
          status: "base",
        },
        {
          key: "allow-flight",
          value: true,
          defaultValue: false,
          description:
            "Разрешать полёт в выживании (нужно для некоторых датапаков/плагинов; элитры работают и при false).",
          status: "aged",
        },
        {
          key: "player-idle-timeout",
          value: 0,
          defaultValue: 0,
          description:
            "Таймаут AFK в минутах до автоматического кика (0 — отключено).",
          status: "base",
        },
        {
          key: "spawn-protection",
          value: 0,
          defaultValue: 16,
          description:
            "Радиус защиты точки спавна от обычных игроков в блоках (0 — отключено).",
          status: "aged",
        },
        {
          key: "enforce-secure-profile",
          value: false,
          defaultValue: true,
          description:
            "Требовать подписанный ключ профиля Mojang для отправки сообщений в чат.",
          status: "aged",
        },
        {
          key: "op-permission-level",
          value: 4,
          defaultValue: 4,
          description: "Уровень прав операторов по умолчанию (1–4).",
          status: "base",
        },
        {
          key: "function-permission-level",
          value: 2,
          defaultValue: 2,
          description: "Уровень прав при выполнении команд из функций/датапаков (1–4).",
          status: "base",
        },
        {
          key: "enable-command-block",
          value: false,
          defaultValue: false,
          description: "Разрешить выполнение командных блоков.",
          status: "base",
        },
        {
          key: "require-resource-pack",
          value: false,
          defaultValue: false,
          description:
            "Отключать игроков, которые отказались от установки серверного ресурспака.",
          status: "base",
        },
      ],
    },
    {
      id: "world-and-generation",
      title: "Мир и генерация",
      subtitle: "Тип мира, дистанции прорисовки и спавн сущностей.",
      defaultOpen: true,
      entries: [
        {
          key: "level-type",
          value: "minecraft:normal",
          defaultValue: "minecraft:normal",
          description:
            "Идентификатор генератора мира (например, minecraft:normal, minecraft:flat, minecraft:amplified).",
          status: "base",
        },
        {
          key: "generate-structures",
          value: true,
          defaultValue: true,
          description: "Генерировать деревни, крепости, храмы и другие структуры.",
          status: "base",
        },
        {
          key: "allow-nether",
          value: true,
          defaultValue: true,
          description: "Разрешить переход игроков в Незер.",
          status: "base",
        },
        {
          key: "max-world-size",
          value: 12500,
          defaultValue: 29999984,
          description: "Максимальный радиус границы мира в блоках.",
          status: "aged",
        },
        {
          key: "view-distance",
          value: 16,
          defaultValue: 10,
          description: "Дистанция отправки чанков клиентам (в чанках).",
          status: "fresh",
        },
        {
          key: "simulation-distance",
          value: 6,
          defaultValue: 10,
          description:
            "Дистанция тиков сущностей, ферм и редстоуна вокруг игрока (в чанках).",
          status: "fresh",
        },
        {
          key: "entity-broadcast-range-percentage",
          value: 100,
          defaultValue: 100,
          description:
            "Процент дистанции, на которой сущности начинают синхронизироваться с клиентом.",
          status: "base",
        },
        {
          key: "spawn-animals",
          value: true,
          defaultValue: true,
          description: "Разрешить естественный спавн пассивных животных.",
          status: "base",
        },
        {
          key: "spawn-monsters",
          value: true,
          defaultValue: true,
          description: "Разрешить спавн враждебных мобов.",
          status: "base",
        },
        {
          key: "spawn-npcs",
          value: true,
          defaultValue: true,
          description: "Разрешить спавн жителей деревень.",
          status: "base",
        },
        {
          key: "initial-enabled-packs",
          value: "vanilla",
          defaultValue: "vanilla",
          description:
            "Список датапаков, включаемых при создании нового мира (через запятую).",
          status: "base",
        },
        {
          key: "initial-disabled-packs",
          value: "",
          defaultValue: "",
          description:
            "Список датапаков, отключаемых при создании нового мира (через запятую).",
          status: "base",
        },
      ],
    },
    {
      id: "performance-and-storage",
      title: "Производительность и хранение",
      subtitle: "Лимиты тиков, сжатие регионов и синхронная запись чанков.",
      defaultOpen: false,
      entries: [
        {
          key: "max-tick-time",
          value: 60000,
          defaultValue: 60000,
          description:
            "Максимальная длительность одного тика в мс до watchdog-завершения (-1 отключает).",
          status: "base",
        },
        {
          key: "max-chained-neighbor-updates",
          value: 600000,
          defaultValue: 1000000,
          description:
            "Лимит последовательных обновлений соседних блоков за тик (защита от зависаний).",
          status: "aged",
        },
        {
          key: "region-file-compression",
          value: "deflate",
          defaultValue: "deflate",
          description:
            "Алгоритм сжатия регион-файлов (deflate, lz4, none и др. в зависимости от версии).",
          status: "base",
        },
        {
          key: "sync-chunk-writes",
          value: true,
          defaultValue: true,
          description:
            "Синхронная запись файлов чанков на диск (безопаснее при сбоях питания, выше I/O-нагрузка).",
          status: "base",
        },
      ],
    },
  ],
};
