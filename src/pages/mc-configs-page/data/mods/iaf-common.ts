// src/pages/mc-configs-page/data/mods/iaf-common.ts

import type { McConfigFileData } from "../../mc-configs.types";

export const iafCommonConfig: McConfigFileData = {
  id: "iaf-common",
  fileName: "iaf-common.json",
  title: "Ice and Fire",
  summary:
    "Общий конфиг Ice and Fire: драконы, существа, инструменты, броня, генерация мира и прочее. (описание писалось самостоятельно, так как json не поддерживает комментарии. Некоторые данные могут быть не точными)",
  blocks: [
    {
      id: "dragon",
      title: "dragon",
      subtitle: "Драконы: статы, полёт, выносливость, грифинг и логова",
      defaultOpen: true,
      entries: [
        {
          key: "maxHealth",
          value: 400.0,
          defaultValue: 500.0,
          description: "Максимальное здоровье драконов.",
          status: "actual",
        },
        {
          key: "eggBornTime",
          value: 7200,
          description: "Время вылупления яйца дракона (обычно в тиках).",
          status: "base",
        },
        {
          key: "maxPathingNodes",
          value: 3000,
          defaultValue: 5000,
          description:
            "Лимит узлов поиска пути (pathfinding) для ИИ дракона; влияет на навигацию и нагрузку.",
          status: "actual",
        },
        {
          key: "villagersFear",
          value: true,
          description: "Пугаются ли жители драконов.",
          status: "base",
        },
        {
          key: "animalsFear",
          value: true,
          description: "Пугаются ли животные драконов.",
          status: "base",
        },
        {
          key: "generate.skeletons",
          value: true,
          description: "Генерировать ли скелеты драконов в мире.",
          status: "base",
        },
        {
          key: "generate.skeletonChance",
          value: 0.0033333333333333335,
          description: "Шанс генерации скелета дракона.",
          status: "base",
        },
        {
          key: "generate.denGoldAmount",
          value: 0.25,
          description: "Множитель/доля золота в логовах драконов.",
          status: "base",
        },
        {
          key: "generate.oreRatio",
          value: 0.022222222222222223,
          description: "Доля руд в генерации логов драконов.",
          status: "base",
        },
        {
          key: "griefing",
          value: false,
          defaultValue: true,
          description:
            "Разрешить ли диким драконам разрушать блоки при атаках и полёте.",
          status: "actual",
        },
        {
          key: "softBlockGriefing",
          value: true,
          defaultValue: true,
          description:
            "Разрешить ли «мягкое» разрушение слабых блоков драконами.",
          status: "base",
        },
        {
          key: "tamedGriefing",
          value: false,
          defaultValue: true,
          description: "Разрешить ли прирученным драконам разрушать блоки.",
          status: "actual",
        },
        {
          key: "flapNoiseDistance",
          value: 4,
          description:
            "Дистанция распространения звука/эффекта взмахов крыльев.",
          status: "base",
        },
        {
          key: "fluteDistance",
          value: 8,
          description: "Радиус действия флейты призыва/управления драконами.",
          status: "base",
        },
        {
          key: "attackDamage",
          value: 14,
          defaultValue: 17,
          description: "Базовый физический урон атак дракона.",
          status: "actual",
        },
        {
          key: "attackDamageFire",
          value: 2.0,
          description: "Дополнительный/модификатор урона огнём у огненных драконов.",
          status: "base",
        },
        {
          key: "attackDamageIce",
          value: 2.5,
          description: "Дополнительный/модификатор урона льдом у ледяных драконов.",
          status: "base",
        },
        {
          key: "attackDamageLightning",
          value: 3.5,
          description:
            "Дополнительный/модификатор урона молнией у грозовых драконов.",
          status: "base",
        },
        {
          key: "maxFlight",
          value: 256,
          description: "Максимальная высота/дистанция полёта дракона.",
          status: "base",
        },
        {
          key: "goldSearchLength",
          value: 30,
          description: "Радиус поиска золота драконом.",
          status: "base",
        },
        {
          key: "canHealFromBiting",
          value: false,
          description:
            "Восстанавливает ли дракон здоровье при укусе существ/добычи.",
          status: "base",
        },
        {
          key: "canDespawn",
          value: true,
          description: "Могут ли драконы деспавниться при удалении игроков.",
          status: "base",
        },
        {
          key: "sleep",
          value: true,
          description: "Засыпают ли драконы (например, в логовах/ночью).",
          status: "base",
        },
        {
          key: "digWhenStuck",
          value: true,
          description:
            "Пытается ли дракон прокопать проход, если застрял при движении.",
          status: "base",
        },
        {
          key: "destroyBoats",
          value: true,
          description: "Разрушают ли драконы лодки при столкновении.",
          status: "base",
        },
        {
          key: "breakBlockCooldown",
          value: 5,
          description: "Задержка между разрушением блоков драконом.",
          status: "base",
        },
        {
          key: "targetSearchLength",
          value: 96,
          description: "Радиус обнаружения целей драконом.",
          status: "actual",
        },
        {
          key: "wanderFromHomeDistance",
          value: 40,
          description:
            "Максимальное расстояние, на которое дракон отходит от «дома»/логова.",
          status: "base",
        },
        {
          key: "hungerTickRate",
          value: 3000,
          description: "Интервал уменьшения сытости/голода дракона.",
          status: "base",
        },
        {
          key: "blockBreakingDropChance",
          value: 0.1,
          description: "Шанс выпадения дропа с блоков, сломанных драконом.",
          status: "base",
        },
        {
          key: "explosiveBreath",
          value: false,
          description: "Вызывает ли дыхание дракона взрывной эффект.",
          status: "base",
        },
        {
          key: "chunkLoadSummonCrystal",
          value: false,
          defaultValue: true,
          description:
            "Загружает ли чанк кристалл призыва дракона (при наличии механики).",
          status: "actual",
        },
        {
          key: "dragonFlightSpeedMod",
          value: 1.0,
          description: "Множитель скорости полёта дракона.",
          status: "base",
        },
        {
          key: "maxTamedDragonAge",
          value: 128,
          description:
            "Предел возраста роста прирученного дракона (по умолчанию рост останавливается на 128 днях).",
          status: "base",
        },
        {
          key: "maxBreathTimeMul",
          value: 1.5,
          defaultValue: 2.0,
          description: "Множитель максимальной длительности дыхания дракона.",
          status: "actual",
        },
        {
          key: "neutralToPlayer",
          value: false,
          description:
            "Ведут ли себя дикие драконы нейтрально к игроку, пока не спровоцированы.",
          status: "base",
        },
        {
          key: "enableBrushDragonScales",
          value: true,
          description:
            "Позволяет счёсывать чешую с драконов кистью по аналогии с броненосцами.",
          status: "base",
        },
        {
          key: "maxBrushScalesDropPerTime",
          value: 2,
          description:
            "Максимальное число чешуек за одно счёсывание кистью.",
          status: "base",
        },
        {
          key: "brushTimesMul",
          value: 1.0,
          description:
            "Множитель частоты/кулдауна счёсывания чешуи кистью.",
          status: "base",
        },
        {
          key: "loot.skull",
          value: true,
          description: "Выпадает ли череп дракона при смерти.",
          status: "base",
        },
        {
          key: "loot.heart",
          value: true,
          description: "Выпадает ли сердце дракона при смерти.",
          status: "base",
        },
        {
          key: "loot.blood",
          value: true,
          description: "Выпадает ли кровь дракона при сборе/смерти.",
          status: "base",
        },
        {
          key: "minStageToBreakBlocks",
          value: 0,
          description:
            "Минимальная стадия развития дракона, с которой разрешено ломать блоки.",
          status: "base",
        },
        {
          key: "avoidWaterPathfinding",
          value: false,
          description:
            "Избегает ли поиск пути дракона захода в воду.",
          status: "base",
        },
        {
          key: "flightStamina",
          value: false,
          description:
            "Включает ли расход выносливости при полёте дракона.",
          status: "base",
        },
        {
          key: "staminaPerStage",
          value: 100.0,
          description: "Прибавка выносливости за стадию роста дракона.",
          status: "base",
        },
        {
          key: "staminaDrainIdlePerTick",
          value: 0.25,
          description: "Расход выносливости за тик в полёте без активного подъёма.",
          status: "base",
        },
        {
          key: "staminaDrainPerClimbUnit",
          value: 2.0,
          description: "Расход выносливости при наборе высоты.",
          status: "base",
        },
        {
          key: "staminaRefundPerFallUnit",
          value: 1.0,
          description: "Восстановление/возврат выносливости при снижении.",
          status: "base",
        },
        {
          key: "staminaRegenGrounded",
          value: 4.0,
          description: "Скорость восстановления выносливости на земле.",
          status: "base",
        },
      ],
    },
    {
      id: "hippogryphs",
      title: "hippogryphs",
      subtitle: "Гиппогрифы: спавн, бой и выносливость в полёте",
      defaultOpen: false,
      entries: [
        {
          key: "spawn",
          value: true,
          description: "Разрешить спавн гиппогрифов.",
          status: "base"
        },
        {
          key: "spawnWeight",
          value: 2,
          description: "Вес спавна гиппогрифов.",
          status: "base"
        },
        {
          key: "fightSpeedMod",
          value: 1.0,
          description: "Множитель скорости гиппогрифа в бою.",
          status: "base",
        },
        {
          key: "flightStamina",
          value: false,
          description: "Включить расход выносливости при полёте гиппогрифа.",
          status: "base",
        },
        {
          key: "maxStamina",
          value: 200.0,
          description: "Максимальный запас выносливости гиппогрифа.",
          status: "base",
        },
        {
          key: "staminaDrainIdlePerTick",
          value: 0.25,
          description: "Расход выносливости за тик в спокойном полёте.",
          status: "base",
        },
        {
          key: "staminaDrainPerClimbUnit",
          value: 2.0,
          description: "Расход выносливости при наборе высоты.",
          status: "base",
        },
        {
          key: "staminaRefundPerFallUnit",
          value: 1.0,
          description: "Возврат выносливости при снижении.",
          status: "base",
        },
        {
          key: "staminaRegenGrounded",
          value: 4.0,
          description: "Восстановление выносливости на земле.",
          status: "base",
        },
      ],
    },
    {
      id: "pixie",
      title: "pixie",
      subtitle: "Пикси: размер, лимит в деревне и кража предметов",
      defaultOpen: false,
      entries: [
        {
          key: "size",
          value: 5,
          description: "Размер/масштаб пикси.",
          status: "base"
        },
        {
          key: "maxPixiesPerVillage",
          value: 8,
          description: "Максимум пикси на одну деревню.",
          status: "base"
        },
        {
          key: "stealItems",
          value: false,
          description: "Могут ли пикси красть предметы у игроков.",
          status: "base",
        },
      ],
    },
    {
      id: "cyclops",
      title: "cyclops",
      subtitle: "Циклопы: спавн, здоровье, урон и грифинг",
      defaultOpen: false,
      entries: [
        {
          key: "spawnWanderingChance",
          value: 0.0011111111111111111,
          description: "Шанс бродячего спавна циклопа вне логова.",
          status: "base",
        },
        {
          key: "sheepSearchLength",
          value: 17,
          description: "Радиус поиска овец циклопом.",
          status: "base",
        },
        {
          key: "maxHealth",
          value: 150.0,
          description: "Максимальное здоровье циклопа.",
          status: "base",
        },
        {
          key: "attackDamage",
          value: 15.0,
          description: "Базовый урон атак циклопа.",
          status: "base",
        },
        {
          key: "biteDamage",
          value: 40.0,
          description: "Урон атаки укусом/захватом циклопа.",
          status: "base",
        },
        {
          key: "griefing",
          value: false,
          defaultValue: true,
          description: "Разрешить ли циклопу разрушать блоки.",
          status: "actual",
        },
      ],
    },
    {
      id: "siren",
      title: "siren",
      subtitle: "Сирены: пение, спавн на пляжах и исчезновение утром",
      defaultOpen: false,
      entries: [
        {
          key: "maxHealth",
          value: 50.0,
          description: "Максимальное здоровье сирены.",
          status: "base"
        },
        {
          key: "maxSingTime",
          value: 12000,
          description: "Максимальная длительность пения сирены.",
          status: "base",
        },
        {
          key: "timeBetweenSongs",
          value: 2000,
          description: "Пауза между песнями сирены.",
          status: "base",
        },
        {
          key: "beachSpawns",
          value: false,
          description: "Разрешить спавн сирен на пляжах.",
          status: "base",
        },
        {
          key: "beachSpawnWeight",
          value: 10,
          description: "Вес спавна сирен на пляжах.",
          status: "base",
        },
        {
          key: "beachMinGroupSize",
          value: 1,
          description: "Минимальный размер группы сирен на пляже.",
          status: "base",
        },
        {
          key: "beachMaxGroupSize",
          value: 1,
          description: "Максимальный размер группы сирен на пляже.",
          status: "base",
        },
        {
          key: "beachMinPlayerDistance",
          value: 48.0,
          description: "Минимальная дистанция до игрока для спавна сирены на пляже.",
          status: "base",
        },
        {
          key: "despawnAtMorning",
          value: true,
          description: "Исчезают ли сирены с наступлением утра.",
          status: "base",
        },
      ],
    },
    {
      id: "gorgon",
      title: "gorgon",
      subtitle: "Горгоны: базовые характеристики",
      defaultOpen: false,
      entries: [
        {
          key: "maxHealth",
          value: 100.0,
          description: "Максимальное здоровье горгоны.",
          status: "base"
        },
      ],
    },
    {
      id: "deathworm",
      title: "deathworm",
      subtitle: "Песчаные черви: спавн, урон и агрессия к монстрам",
      defaultOpen: false,
      entries: [
        {
          key: "spawnChance",
          value: 0.03333333333333333,
          description: "Шанс спавна песчаного червя (deathworm).",
          status: "base"
        },
        {
          key: "targetSearchLength",
          value: 48,
          description: "Радиус поиска целей песчаным червём.",
          status: "base"
        },
        {
          key: "maxHealth",
          value: 10.0,
          description: "Максимальное здоровье песчаного червя.",
          status: "base"
        },
        {
          key: "attackDamage",
          value: 3.0,
          description: "Базовый урон атак песчаного червя.",
          status: "base"
        },
        {
          key: "attackMonsters",
          value: true,
          description: "Атакует ли песчаный червь других монстров.",
          status: "base"
        },
      ],
    },
    {
      id: "cockatrice",
      title: "cockatrice",
      subtitle: "Кокатрисы: спавн, яйца и взаимодействие с курами",
      defaultOpen: false,
      entries: [
        {
          key: "spawn",
          value: true,
          description: "Разрешить спавн василисков/кокатрисов.",
          status: "base"
        },
        {
          key: "spawnWeight",
          value: 4,
          description: "Вес спавна кокатрисов.",
          status: "base"
        },
        {
          key: "chickenSearchLength",
          value: 32,
          description: "Радиус поиска кур кокатрисом.",
          status: "base"
        },
        {
          key: "eggChance",
          value: 0.03333333333333333,
          description: "Шанс появления яйца кокатриса.",
          status: "base"
        },
        {
          key: "maxHealth",
          value: 40.0,
          description: "Максимальное здоровье кокатриса.",
          status: "base"
        },
        {
          key: "chickensLayRottenEggs",
          value: true,
          description: "Несут ли куры гнилые яйца при условиях механики кокатриса.",
          status: "base"
        },
      ],
    },
    {
      id: "bird",
      title: "bird",
      subtitle: "Птицы: спавн, стая, высота полёта и перья",
      defaultOpen: false,
      entries: [
        {
          key: "spawnChance",
          value: 0.0125,
          description: "Шанс спавна птиц (stymphalian / амфитер-птиц по настройке мода).",
          status: "base"
        },
        {
          key: "targetSearchLength",
          value: 48,
          description: "Радиус поиска целей.",
          status: "base"
        },
        {
          key: "featherDropChance",
          value: 0.04,
          description: "Шанс выпадения перьев.",
          status: "base"
        },
        {
          key: "featherAttackDamage",
          value: 1.0,
          description: "Урон от перьевых атак.",
          status: "base"
        },
        {
          key: "flockLength",
          value: 40,
          description: "Радиус/размер стаи.",
          status: "base"
        },
        {
          key: "flightHeight",
          value: 80,
          description: "Высота полёта.",
          status: "base"
        },
        {
          key: "attackAnimals",
          value: false,
          description: "Атакуют ли животных.",
          status: "base"
        },
      ],
    },
    {
      id: "troll",
      title: "troll",
      subtitle: "Тролли: спавн, урон, здоровье и дроп оружия",
      defaultOpen: false,
      entries: [
        {
          key: "spawn",
          value: true,
          description: "Разрешить спавн троллей.",
          status: "base"
        },
        {
          key: "spawnWeight",
          value: 60,
          description: "Вес спавна троллей.",
          status: "base"
        },
        {
          key: "dropWeapon",
          value: true,
          description: "Роняют ли тролли своё оружие при смерти.",
          status: "base"
        },
        {
          key: "maxHealth",
          value: 50.0,
          description: "Максимальное здоровье тролля.",
          status: "base"
        },
        {
          key: "attackDamage",
          value: 10.0,
          description: "Урон атак тролля.",
          status: "base"
        },
      ],
    },
    {
      id: "amphithere",
      title: "amphithere",
      subtitle: "Амфитеры: полёт, планирование, выносливость и блуждание",
      defaultOpen: false,
      entries: [
        {
          key: "spawn",
          value: true,
          description: "Разрешить спавн амфитер.",
          status: "base"
        },
        {
          key: "spawnWeight",
          value: 50,
          description: "Вес спавна амфитер.",
          status: "base"
        },
        {
          key: "villagerSearchLength",
          value: 48.0,
          description: "Радиус обнаружения жителей амфитерой.",
          status: "base"
        },
        {
          key: "tameTime",
          value: 400,
          description: "Длительность/прогресс приручения.",
          status: "base"
        },
        {
          key: "flightSpeed",
          value: 1.75,
          description: "Базовая скорость полёта.",
          status: "base"
        },
        {
          key: "maxHealth",
          value: 50.0,
          description: "Максимальное здоровье амфитеры.",
          status: "base"
        },
        {
          key: "attackDamage",
          value: 7.0,
          description: "Урон атак амфитеры.",
          status: "base"
        },
        {
          key: "flightRework",
          value: false,
          description: "Включить переработанную физику/логику полёта амфитеры.",
          status: "base"
        },
        {
          key: "constantFlightSpeed",
          value: 0.8,
          description: "Постоянная крейсерская скорость полёта.",
          status: "base"
        },
        {
          key: "maxStamina",
          value: 200.0,
          description: "Максимальная выносливость.",
          status: "base"
        },
        {
          key: "staminaDrainIdlePerTick",
          value: 0.25,
          description: "Расход выносливости за тик в полёте.",
          status: "base"
        },
        {
          key: "staminaDrainPerClimbUnit",
          value: 2.0,
          description: "Расход выносливости при наборе высоты.",
          status: "base"
        },
        {
          key: "staminaRegenGrounded",
          value: 4.0,
          description: "Восстановление выносливости на земле.",
          status: "base"
        },
        {
          key: "glideEnterStamina",
          value: 0.0,
          description: "Порог/затрата выносливости для входа в планирование.",
          status: "base"
        },
        {
          key: "forcedGlideAngleDegrees",
          value: 30.0,
          description: "Угол планирования в градусах.",
          status: "base"
        },
        {
          key: "forcedClimbAngleDegrees",
          value: 45.0,
          description: "Угол набора высоты в градусах.",
          status: "base"
        },
        {
          key: "ignoreTakeoffInputPitchDegrees",
          value: 20.0,
          description: "Порог угла наклона при взлёте.",
          status: "base"
        },
        {
          key: "wanderMinDistance",
          value: 15.0,
          description: "Минимальная дистанция блуждания.",
          status: "base"
        },
        {
          key: "wanderMaxDistance",
          value: 30.0,
          description: "Максимальная дистанция блуждания.",
          status: "base"
        },
        {
          key: "wanderMinAltitude",
          value: 8,
          description: "Минимальная высота полёта при блуждании.",
          status: "base"
        },
        {
          key: "wanderMaxAltitude",
          value: 20,
          description: "Максимальная высота полёта при блуждании.",
          status: "base"
        },
      ],
    },
    {
      id: "seaSerpent",
      title: "seaSerpent",
      subtitle: "Морские змеи: спавн, урон, грифинг и древний модификатор",
      defaultOpen: false,
      entries: [
        {
          key: "spawnChance",
          value: 0.004,
          description: "Шанс спавна морского змея.",
          status: "base"
        },
        {
          key: "griefing",
          value: false,
          defaultValue: true,
          description: "Разрешить ли морскому змею разрушать блоки.",
          status: "actual"
        },
        {
          key: "baseHealth",
          value: 20.0,
          description: "Базовое здоровье морского змея.",
          status: "base"
        },
        {
          key: "attackDamage",
          value: 4.0,
          description: "Базовый урон морского змея.",
          status: "base"
        },
        {
          key: "normalModifier",
          value: 1.0,
          description: "Множитель характеристик обычных морских змей.",
          status: "base"
        },
        {
          key: "ancientModifier",
          value: 1.5,
          description: "Множитель характеристик древних морских змей.",
          status: "base"
        },
      ],
    },
    {
      id: "lich",
      title: "lich",
      subtitle: "Личи: спавн и вес появления",
      defaultOpen: false,
      entries: [
        {
          key: "spawn",
          value: true,
          description: "Разрешить спавн личей.",
          status: "base"
        },
        {
          key: "spawnWeight",
          value: 4,
          description: "Вес спавна личей.",
          status: "base"
        },
        {
          key: "spawnChance",
          value: 0.1,
          description: "Шанс спавна личей.",
          status: "base"
        },
      ],
    },
    {
      id: "hydra",
      title: "hydra",
      subtitle: "Гидры: здоровье и боевые параметры",
      defaultOpen: false,
      entries: [
        {
          key: "maxHealth",
          value: 250.0,
          description: "Максимальное здоровье гидры.",
          status: "base"
        },
      ],
    },
    {
      id: "hippocampus",
      title: "hippocampus",
      subtitle: "Гиппокампы: спавн, плавание и потоки пузырей",
      defaultOpen: false,
      entries: [
        {
          key: "spawnChance",
          value: 0.025,
          description: "Шанс спавна гиппокампов.",
          status: "base"
        },
        {
          key: "swimSpeedMod",
          value: 1.0,
          description: "Множитель скорости плавания.",
          status: "base"
        },
        {
          key: "bubbleColumnImmunity",
          value: false,
          description: "Невосприимчивость к потокам пузырей.",
          status: "base"
        },
      ],
    },
    {
      id: "ghost",
      title: "ghost",
      subtitle: "Призраки: спавн после смертей, сундуки и характеристики",
      defaultOpen: false,
      entries: [
        {
          key: "maxHealth",
          value: 30.0,
          description: "Максимальное здоровье призрака.",
          status: "base"
        },
        {
          key: "attackDamage",
          value: 3.0,
          description: "Урон атак призрака.",
          status: "base"
        },
        {
          key: "fromPlayerDeaths",
          value: true,
          description: "Могут ли призраки появляться после гибели игроков.",
          status: "base"
        },
        {
          key: "alwaysSpawnFromChest",
          value: false,
          description: "Всегда ли призывать призрака при открытии сундука в структурах.",
          status: "base"
        },
      ],
    },
    {
      id: "tools",
      title: "tools",
      subtitle: "Оружие и артефакты: драконья сталь, молнии, пикси и гидра",
      defaultOpen: false,
      entries: [
        {
          key: "dragonFireAbility",
          value: true,
          description: "Способность огненного оружия/инструментов драконов.",
          status: "base"
        },
        {
          key: "dragonIceAbility",
          value: true,
          description: "Способность ледяного оружия/инструментов драконов.",
          status: "base"
        },
        {
          key: "dragonLightningAbility",
          value: true,
          description: "Способность грозового оружия/инструментов драконов.",
          status: "base"
        },
        {
          key: "dragonsteelFireDuration",
          value: 15,
          description: "Длительность огненного эффекта драконьей стали.",
          status: "base"
        },
        {
          key: "dragonBloodFireDuration",
          value: 5,
          description: "Длительность огненного эффекта крови дракона.",
          status: "base"
        },
        {
          key: "dragonsteelFrozenDuration",
          value: 300,
          description: "Длительность заморозки у оружия из ледяной драконьей стали.",
          status: "base"
        },
        {
          key: "dragonBloodFrozenDuration",
          value: 100,
          description: "Длительность заморозки у оружия из крови ледяного дракона.",
          status: "base"
        },
        {
          key: "phantasmalBladeAbility",
          value: true,
          description: "Способность призрачного клинка (Phantasmal Blade).",
          status: "base"
        },
        {
          key: "dragonLightningSearchRange",
          value: 10.0,
          description: "Радиус поиска целей для цепной молнии драконьей стали.",
          status: "base"
        },
        {
          key: "dragonLightningDamageReduction",
          value: 0.5,
          description: "Коэффициент затухания/снижения урона молнии.",
          status: "base"
        },
        {
          key: "dragonLightningMaxSearchCount",
          value: 10,
          description: "Максимум целей для молнии.",
          status: "base"
        },
        {
          key: "pixieWandCooldown",
          value: 5,
          description: "Перезарядка жезла пикси.",
          status: "base"
        },
        {
          key: "pixieChargeEffectDuration",
          value: 100,
          description: "Длительность эффекта заряда пикси.",
          status: "base"
        },
        {
          key: "hydraHeartRegenDuration",
          value: 900,
          description: "Длительность регенерации от сердца гидры.",
          status: "base"
        },
        {
          key: "hydraHeartNerfedBrackets",
          value: false,
          description: "Ослабленный режим работы сердца гидры.",
          status: "base"
        },
        {
          key: "deathwormGauntletRange",
          value: 5.0,
          description: "Дальность действия перчатки песчаного червя.",
          status: "base"
        },
        {
          key: "deathwormGauntletKnockbackMin",
          value: 0.5,
          description: "Минимальное отбрасывание у перчатки песчаного червя.",
          status: "base"
        },
        {
          key: "deathwormGauntletKnockbackMax",
          value: 0.5,
          description: "Максимальное отбрасывание у перчатки песчаного червя.",
          status: "base"
        },
        {
          key: "deathwormGauntletRayTargeting",
          value: false,
          description: "Нацеливание лучом (ray targeting) для перчатки песчаного червя.",
          status: "base"
        },
      ],
    },
    {
      id: "armors",
      title: "armors",
      subtitle: "Броня: драконья сталь, чешуя, тролль, страж приливов и слоты",
      defaultOpen: true,
      entries: [
        {
          key: "dragonSteelBaseDamage",
          value: 18.0,
          description: "Базовый урон снаряжения/оружия из драконьей стали.",
          status: "actual"
        },
        {
          key: "dragonSteelBaseDurability",
          value: 8000,
          description: "Базовая прочность снаряжения из драконьей стали.",
          status: "base"
        },
        {
          key: "dragonsteelArmorToughness",
          value: 4.0,
          description: "Показатель вязкости (toughness) брони из драконьей стали.",
          status: "actual"
        },
        {
          key: "dragonsteelHelmetArmor",
          value: 5,
          description: "Очки защиты шлема из драконьей стали.",
          status: "actual"
        },
        {
          key: "dragonsteelHelmetDurability",
          value: 1760,
          description: "Прочность шлема из драконьей стали.",
          status: "base"
        },
        {
          key: "dragonsteelChestplateArmor",
          value: 9,
          description: "Очки защиты нагрудника из драконьей стали.",
          status: "actual"
        },
        {
          key: "dragonsteelChestplateDurability",
          value: 2560,
          description: "Прочность нагрудника из драконьей стали.",
          status: "base"
        },
        {
          key: "dragonsteelLeggingsArmor",
          value: 7,
          description: "Очки защиты поножей из драконьей стали.",
          status: "actual"
        },
        {
          key: "dragonsteelLeggingsDurability",
          value: 2400,
          description: "Прочность поножей из драконьей стали.",
          status: "base"
        },
        {
          key: "dragonsteelBootsArmor",
          value: 5,
          description: "Очки защиты ботинок из драконьей стали.",
          status: "actual"
        },
        {
          key: "dragonsteelBootsDurability",
          value: 2080,
          description: "Прочность ботинок из драконьей стали.",
          status: "base"
        },
        {
          key: "dragonsteelArmorEnchantability",
          value: 30,
          description: "Зачаровываемость брони из драконьей стали.",
          status: "base"
        },
        {
          key: "dragonsteelArmorKnockbackResistance",
          value: 0.1,
          description: "Сопротивление отбрасыванию брони из драконьей стали.",
          status: "base"
        },
        {
          key: "dragonScaleBreathReduction",
          value: true,
          description: "Снижение урона дыханием драконов в чешуйчатой броне.",
          status: "base"
        },
        {
          key: "dragonSteelBreathReduction",
          value: true,
          description: "Снижение урона дыханием драконов в броне из драконьей стали.",
          status: "base"
        },
        {
          key: "trollProjectileReduction",
          value: true,
          description: "Снижение урона от снарядов в броне тролля.",
          status: "base"
        },
        {
          key: "tideGuardianEffects",
          value: true,
          description: "Эффекты комплекта стража приливов (Tide Guardian).",
          status: "base"
        },
        {
          key: "cosmeticArmorUnbreakable",
          value: false,
          description: "Неразрушимость декоративной/косметической брони.",
          status: "base"
        },
        {
          key: "dragonScaleProtection",
          value: [5, 7, 9, 5],
          description: "Защита чешуйчатой брони по слотам [шлем, нагрудник, поножи, ботинки].",
          status: "base"
        },
        {
          key: "trollProtection",
          value: [2, 5, 7, 3],
          description: "Защита брони тролля по слотам [шлем, нагрудник, поножи, ботинки].",
          status: "base"
        },
        {
          key: "copperProtection",
          value: [1, 3, 4, 2],
          description: "Защита медной брони по слотам [шлем, нагрудник, поножи, ботинки].",
          status: "base"
        },
        {
          key: "silverProtection",
          value: [1, 4, 5, 2],
          description: "Защита серебряной брони по слотам [шлем, нагрудник, поножи, ботинки].",
          status: "base"
        },
        {
          key: "deathwormProtection",
          value: [2, 5, 7, 3],
          description: "Защита брони песчаного червя по слотам [шлем, нагрудник, поножи, ботинки].",
          status: "base"
        },
        {
          key: "tideGuardianProtection",
          value: [4, 7, 8, 4],
          description: "Защита брони стража приливов по слотам [шлем, нагрудник, поножи, ботинки].",
          status: "base"
        },
        {
          key: "dragonScaleToughness",
          value: 2.0,
          description: "Вязкость чешуйчатой брони.",
          status: "base"
        },
        {
          key: "trollToughness",
          value: 1.0,
          description: "Вязкость брони тролля.",
          status: "base"
        },
        {
          key: "deathwormToughness",
          value: 1.5,
          description: "Вязкость брони песчаного червя.",
          status: "base"
        },
        {
          key: "tideGuardianToughness",
          value: 2.5,
          description: "Вязкость брони стража приливов.",
          status: "base"
        },
      ],
    },
    {
      id: "worldgen",
      title: "worldgen",
      subtitle: "Генерация мира: логова драконов, храмы, деревни и дистанции",
      defaultOpen: true,
      entries: [
        {
          key: "dangerousDistanceLimit",
          value: 650.0,
          defaultValue: 1000.0,
          description: "Дистанция/порог генерации опасных структур от точки отсчёта.",
          status: "actual"
        },
        {
          key: "generateFireDragonCaveChance",
          value: 0.36,
          defaultValue: 0.5,
          description: "Шанс генерации пещеры огненного дракона.",
          status: "actual"
        },
        {
          key: "generateFireDragonRoostChance",
          value: 0.31,
          defaultValue: 0.5,
          description: "Шанс генерации логова/насеста огненного дракона.",
          status: "actual"
        },
        {
          key: "preventIceDragonStructuresInEnd",
          value: true,
          defaultValue: true,
          description: "Предотвратить генерацию структур ледяного дракона в Краю.",
          status: "base"
        },
        {
          key: "generateIceDragonCaveChance",
          value: 0.31,
          defaultValue: 0.5,
          description: "Шанс генерации пещеры ледяного дракона.",
          status: "actual"
        },
        {
          key: "generateIceDragonRoostChance",
          value: 0.27,
          defaultValue: 0.5,
          description: "Шанс генерации логова/насеста ледяного дракона.",
          status: "actual"
        },
        {
          key: "generateLightningDragonCaveChance",
          value: 0.3,
          defaultValue: 0.5,
          description: "Шанс генерации пещеры грозового дракона.",
          status: "actual"
        },
        {
          key: "generateLightningDragonRoostChance",
          value: 0.32,
          defaultValue: 0.5,
          description: "Шанс генерации логова/насеста грозового дракона.",
          status: "actual"
        },
        {
          key: "generateCyclopsCaveChance",
          value: 0.33,
          defaultValue: 0.5,
          description: "Шанс генерации пещеры циклопа.",
          status: "actual"
        },
        {
          key: "generateGorgonTempleChance",
          value: 0.5,
          defaultValue: 0.5,
          description: "Шанс генерации храма горгоны.",
          status: "base"
        },
        {
          key: "generateGraveYardChance",
          value: 0.5,
          defaultValue: 0.5,
          description: "Шанс генерации кладбища.",
          status: "base"
        },
        {
          key: "generateHydraCaveChance",
          value: 0.29,
          defaultValue: 0.5,
          description: "Шанс генерации пещеры гидры.",
          status: "actual"
        },
        {
          key: "generateMausoleumChance",
          value: 0.5,
          defaultValue: 0.5,
          description: "Шанс генерации мавзолея.",
          status: "base"
        },
        {
          key: "generatePixieVillageChance",
          value: 0.2,
          defaultValue: 0.2,
          description: "Шанс генерации деревни пикси.",
          status: "base"
        },
        {
          key: "generateSirenIslandChance",
          value: 0.37,
          defaultValue: 0.5,
          description: "Шанс генерации острова сирен.",
          status: "actual"
        },
        {
          key: "dragonCaveYOffset",
          value: 0,
          defaultValue: 0,
          description: "Смещение по высоте (Y) для пещер драконов.",
          status: "base"
        },
      ],
    },
    {
      id: "misc",
      title: "misc",
      subtitle: "Разное: искатели драконов и Королева ужаса",
      defaultOpen: false,
      entries: [
        {
          key: "enableDragonSeeker",
          value: true,
          defaultValue: true,
          description: "Включает искатели драконов (Dragon Seekers) для поиска драконов поблизости.",
          status: "base"
        },
        {
          key: "dreadQueenMaxHealth",
          value: 750.0,
          defaultValue: 750,
          description: "Максимальное здоровье Королевы ужаса (Dread Queen).",
          status: "base"
        },
      ],
    },
  ],
};
