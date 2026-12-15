// src/pages/mc-configs-page/data/iaf-common.ts

import type { McConfigFileData } from "../mc-configs.types";

export const iafCommonConfig: McConfigFileData = {
  id: "iaf-common",
  fileName: "iaf-common.json",
  modName: "Ice and Fire",
  summary:
    "Общий конфиг Ice and Fire: драконы, существа, инструменты, броня, генерация мира и прочее. (описание писалось самостоятельно, так как json не поддерживает комментарии. Некоторые данные могут быть не точными)",
  blocks: [
    {
      id: "dragon",
      title: "dragon",
      subtitle: "Драконы: статы, полёт, выносливость, грифинг и логова",
      defaultOpen: false,
      entries: [
        {
          key: "maxHealth",
          value: 400.0,
          description: "Максимальное здоровье драконов.",
        },
        {
          key: "eggBornTime",
          value: 7200,
          description: "Время вылупления яйца дракона (обычно в тиках).",
        },
        {
          key: "maxPathingNodes",
          value: 3000,
          description:
            "Лимит узлов поиска пути (pathfinding) для ИИ дракона; влияет на навигацию и нагрузку.",
        },
        {
          key: "villagersFear",
          value: true,
          description: "Пугаются ли жители драконов.",
        },
        {
          key: "animalsFear",
          value: true,
          description: "Пугаются ли животные драконов.",
        },
        {
          key: "generate.skeletons",
          value: true,
          description: "Генерировать ли скелеты драконов в мире.",
        },
        {
          key: "generate.skeletonChance",
          value: 0.0033333333333333335,
          description: "Шанс генерации скелета дракона.",
        },
        {
          key: "generate.denGoldAmount",
          value: 0.25,
          description: "Множитель/доля золота в логовах драконов.",
        },
        {
          key: "generate.oreRatio",
          value: 0.022222222222222223,
          description: "Доля руд в генерации логов драконов.",
        },
        {
          key: "griefing",
          value: false,
          description:
            "Разрешить ли диким драконам разрушать блоки при атаках и полёте.",
        },
        {
          key: "softBlockGriefing",
          value: false,
          description:
            "Разрешить ли «мягкое» разрушение слабых блоков драконами.",
        },
        {
          key: "tamedGriefing",
          value: false,
          description: "Разрешить ли прирученным драконам разрушать блоки.",
        },
        {
          key: "flapNoiseDistance",
          value: 4,
          description:
            "Дистанция распространения звука/эффекта взмахов крыльев.",
        },
        {
          key: "fluteDistance",
          value: 8,
          description: "Радиус действия флейты призыва/управления драконами.",
        },
        {
          key: "attackDamage",
          value: 14,
          description: "Базовый физический урон атак дракона.",
        },
        {
          key: "attackDamageFire",
          value: 2.0,
          description: "Дополнительный/модификатор урона огнём у огненных драконов.",
        },
        {
          key: "attackDamageIce",
          value: 2.5,
          description: "Дополнительный/модификатор урона льдом у ледяных драконов.",
        },
        {
          key: "attackDamageLightning",
          value: 3.5,
          description:
            "Дополнительный/модификатор урона молнией у грозовых драконов.",
        },
        {
          key: "maxFlight",
          value: 256,
          description: "Максимальная высота/дистанция полёта дракона.",
        },
        {
          key: "goldSearchLength",
          value: 30,
          description: "Радиус поиска золота драконом.",
        },
        {
          key: "canHealFromBiting",
          value: false,
          description:
            "Восстанавливает ли дракон здоровье при укусе существ/добычи.",
        },
        {
          key: "canDespawn",
          value: true,
          description: "Могут ли драконы деспавниться при удалении игроков.",
        },
        {
          key: "sleep",
          value: true,
          description: "Засыпают ли драконы (например, в логовах/ночью).",
        },
        {
          key: "digWhenStuck",
          value: true,
          description:
            "Пытается ли дракон прокопать проход, если застрял при движении.",
        },
        {
          key: "destroyBoats",
          value: true,
          description: "Разрушают ли драконы лодки при столкновении.",
        },
        {
          key: "breakBlockCooldown",
          value: 5,
          description: "Задержка между разрушением блоков драконом.",
        },
        {
          key: "targetSearchLength",
          value: 96,
          description: "Радиус обнаружения целей драконом.",
        },
        {
          key: "wanderFromHomeDistance",
          value: 40,
          description:
            "Максимальное расстояние, на которое дракон отходит от «дома»/логова.",
        },
        {
          key: "hungerTickRate",
          value: 3000,
          description: "Интервал уменьшения сытости/голода дракона.",
        },
        {
          key: "blockBreakingDropChance",
          value: 0.1,
          description: "Шанс выпадения дропа с блоков, сломанных драконом.",
        },
        {
          key: "explosiveBreath",
          value: false,
          description: "Вызывает ли дыхание дракона взрывной эффект.",
        },
        {
          key: "chunkLoadSummonCrystal",
          value: false,
          description:
            "Загружает ли чанк кристалл призыва дракона (при наличии механики).",
        },
        {
          key: "dragonFlightSpeedMod",
          value: 1.0,
          description: "Множитель скорости полёта дракона.",
        },
        {
          key: "maxTamedDragonAge",
          value: 128,
          description:
            "Предел возраста роста прирученного дракона (по умолчанию рост останавливается на 128 днях).",
        },
        {
          key: "maxBreathTimeMul",
          value: 1.5,
          description: "Множитель максимальной длительности дыхания дракона.",
        },
        {
          key: "neutralToPlayer",
          value: false,
          description:
            "Ведут ли себя дикие драконы нейтрально к игроку, пока не спровоцированы.",
        },
        {
          key: "enableBrushDragonScales",
          value: true,
          description:
            "Позволяет счёсывать чешую с драконов кистью по аналогии с броненосцами.",
        },
        {
          key: "maxBrushScalesDropPerTime",
          value: 2,
          description:
            "Максимальное число чешуек за одно счёсывание кистью.",
        },
        {
          key: "brushTimesMul",
          value: 1.0,
          description:
            "Множитель частоты/кулдауна счёсывания чешуи кистью.",
        },
        {
          key: "loot.skull",
          value: true,
          description: "Выпадает ли череп дракона при смерти.",
        },
        {
          key: "loot.heart",
          value: true,
          description: "Выпадает ли сердце дракона при смерти.",
        },
        {
          key: "loot.blood",
          value: true,
          description: "Выпадает ли кровь дракона при сборе/смерти.",
        },
        {
          key: "minStageToBreakBlocks",
          value: 0,
          description:
            "Минимальная стадия развития дракона, с которой разрешено ломать блоки.",
        },
        {
          key: "avoidWaterPathfinding",
          value: false,
          description:
            "Избегает ли поиск пути дракона захода в воду.",
        },
        {
          key: "flightStamina",
          value: false,
          description:
            "Включает ли расход выносливости при полёте дракона.",
        },
        {
          key: "staminaPerStage",
          value: 100.0,
          description: "Прибавка выносливости за стадию роста дракона.",
        },
        {
          key: "staminaDrainIdlePerTick",
          value: 0.25,
          description: "Расход выносливости за тик в полёте без активного подъёма.",
        },
        {
          key: "staminaDrainPerClimbUnit",
          value: 2.0,
          description: "Расход выносливости при наборе высоты.",
        },
        {
          key: "staminaRefundPerFallUnit",
          value: 1.0,
          description: "Восстановление/возврат выносливости при снижении.",
        },
        {
          key: "staminaRegenGrounded",
          value: 4.0,
          description: "Скорость восстановления выносливости на земле.",
        },
      ],
    },
    {
      id: "hippogryphs",
      title: "hippogryphs",
      subtitle: "Гиппогрифы: спавн, бой и выносливость в полёте",
      defaultOpen: false,
      entries: [
        { key: "spawn", value: true, description: "Разрешить спавн гиппогрифов." },
        { key: "spawnWeight", value: 2, description: "Вес спавна гиппогрифов." },
        {
          key: "fightSpeedMod",
          value: 1.0,
          description: "Множитель скорости гиппогрифа в бою.",
        },
        {
          key: "flightStamina",
          value: false,
          description: "Включить расход выносливости при полёте гиппогрифа.",
        },
        {
          key: "maxStamina",
          value: 200.0,
          description: "Максимальный запас выносливости гиппогрифа.",
        },
        {
          key: "staminaDrainIdlePerTick",
          value: 0.25,
          description: "Расход выносливости за тик в спокойном полёте.",
        },
        {
          key: "staminaDrainPerClimbUnit",
          value: 2.0,
          description: "Расход выносливости при наборе высоты.",
        },
        {
          key: "staminaRefundPerFallUnit",
          value: 1.0,
          description: "Возврат выносливости при снижении.",
        },
        {
          key: "staminaRegenGrounded",
          value: 4.0,
          description: "Восстановление выносливости на земле.",
        },
      ],
    },
    {
      id: "pixie",
      title: "pixie",
      subtitle: "Пикси: размер, лимит в деревне и кража предметов",
      defaultOpen: false,
      entries: [
        { key: "size", value: 5, description: "Размер/масштаб пикси." },
        {
          key: "maxPixiesPerVillage",
          value: 8,
          description: "Максимум пикси на одну деревню.",
        },
        {
          key: "stealItems",
          value: false,
          description: "Могут ли пикси красть предметы у игроков.",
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
        },
        {
          key: "sheepSearchLength",
          value: 17,
          description: "Радиус поиска овец циклопом.",
        },
        {
          key: "maxHealth",
          value: 150.0,
          description: "Максимальное здоровье циклопа.",
        },
        {
          key: "attackDamage",
          value: 15.0,
          description: "Базовый урон атак циклопа.",
        },
        {
          key: "biteDamage",
          value: 40.0,
          description: "Урон атаки укусом/захватом циклопа.",
        },
        {
          key: "griefing",
          value: false,
          description: "Разрешить ли циклопу разрушать блоки.",
        },
      ],
    },
    {
      id: "siren",
      title: "siren",
      subtitle: "Сирены: пение, спавн на пляжах и исчезновение утром",
      defaultOpen: false,
      entries: [
        { key: "maxHealth", value: 50.0, description: "Максимальное здоровье сирены." },
        {
          key: "maxSingTime",
          value: 12000,
          description: "Максимальная длительность пения сирены.",
        },
        {
          key: "timeBetweenSongs",
          value: 2000,
          description: "Пауза между песнями сирены.",
        },
        {
          key: "beachSpawns",
          value: false,
          description: "Разрешить спавн сирен на пляжах.",
        },
        {
          key: "beachSpawnWeight",
          value: 10,
          description: "Вес спавна сирен на пляжах.",
        },
        {
          key: "beachMinGroupSize",
          value: 1,
          description: "Минимальный размер группы сирен на пляже.",
        },
        {
          key: "beachMaxGroupSize",
          value: 1,
          description: "Максимальный размер группы сирен на пляже.",
        },
        {
          key: "beachMinPlayerDistance",
          value: 48.0,
          description: "Минимальная дистанция до игрока для спавна сирены на пляже.",
        },
        {
          key: "despawnAtMorning",
          value: true,
          description: "Исчезают ли сирены с наступлением утра.",
        },
      ],
    },
    {
      id: "gorgon",
      title: "gorgon",
      subtitle: "Горгоны: базовые характеристики",
      defaultOpen: false,
      entries: [
        { key: "maxHealth", value: 100.0, description: "Максимальное здоровье горгоны." },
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
        },
        {
          key: "targetSearchLength",
          value: 48,
          description: "Радиус поиска целей песчаным червём.",
        },
        {
          key: "maxHealth",
          value: 10.0,
          description: "Максимальное здоровье песчаного червя.",
        },
        {
          key: "attackDamage",
          value: 3.0,
          description: "Базовый урон атак песчаного червя.",
        },
        {
          key: "attackMonsters",
          value: true,
          description: "Атакует ли песчаный червь других монстров.",
        },
      ],
    },
    {
      id: "cockatrice",
      title: "cockatrice",
      subtitle: "Кокатрисы: спавн, яйца и взаимодействие с курами",
      defaultOpen: false,
      entries: [
        { key: "spawn", value: true, description: "Разрешить спавн василисков/кокатрисов." },
        { key: "spawnWeight", value: 4, description: "Вес спавна кокатрисов." },
        {
          key: "chickenSearchLength",
          value: 32,
          description: "Радиус поиска кур кокатрисом.",
        },
        {
          key: "eggChance",
          value: 0.03333333333333333,
          description: "Шанс появления яйца кокатриса.",
        },
        {
          key: "maxHealth",
          value: 40.0,
          description: "Максимальное здоровье кокатриса.",
        },
        {
          key: "chickensLayRottenEggs",
          value: true,
          description: "Несут ли куры гнилые яйца при условиях механики кокатриса.",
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
        },
        {
          key: "targetSearchLength",
          value: 48,
          description: "Радиус поиска целей.",
        },
        {
          key: "featherDropChance",
          value: 0.04,
          description: "Шанс выпадения перьев.",
        },
        {
          key: "featherAttackDamage",
          value: 1.0,
          description: "Урон от перьевых атак.",
        },
        {
          key: "flockLength",
          value: 40,
          description: "Радиус/размер стаи.",
        },
        {
          key: "flightHeight",
          value: 80,
          description: "Высота полёта.",
        },
        {
          key: "attackAnimals",
          value: false,
          description: "Атакуют ли животных.",
        },
      ],
    },
    {
      id: "troll",
      title: "troll",
      subtitle: "Тролли: спавн, урон, здоровье и дроп оружия",
      defaultOpen: false,
      entries: [
        { key: "spawn", value: true, description: "Разрешить спавн троллей." },
        { key: "spawnWeight", value: 60, description: "Вес спавна троллей." },
        {
          key: "dropWeapon",
          value: true,
          description: "Роняют ли тролли своё оружие при смерти.",
        },
        { key: "maxHealth", value: 50.0, description: "Максимальное здоровье тролля." },
        { key: "attackDamage", value: 10.0, description: "Урон атак тролля." },
      ],
    },
    {
      id: "amphithere",
      title: "amphithere",
      subtitle: "Амфитеры: полёт, планирование, выносливость и блуждание",
      defaultOpen: false,
      entries: [
        { key: "spawn", value: true, description: "Разрешить спавн амфитер." },
        { key: "spawnWeight", value: 50, description: "Вес спавна амфитер." },
        {
          key: "villagerSearchLength",
          value: 48.0,
          description: "Радиус обнаружения жителей амфитерой.",
        },
        { key: "tameTime", value: 400, description: "Длительность/прогресс приручения." },
        { key: "flightSpeed", value: 1.75, description: "Базовая скорость полёта." },
        { key: "maxHealth", value: 50.0, description: "Максимальное здоровье амфитеры." },
        { key: "attackDamage", value: 7.0, description: "Урон атак амфитеры." },
        {
          key: "flightRework",
          value: false,
          description: "Включить переработанную физику/логику полёта амфитеры.",
        },
        {
          key: "constantFlightSpeed",
          value: 0.8,
          description: "Постоянная крейсерская скорость полёта.",
        },
        { key: "maxStamina", value: 200.0, description: "Максимальная выносливость." },
        {
          key: "staminaDrainIdlePerTick",
          value: 0.25,
          description: "Расход выносливости за тик в полёте.",
        },
        {
          key: "staminaDrainPerClimbUnit",
          value: 2.0,
          description: "Расход выносливости при наборе высоты.",
        },
        {
          key: "staminaRegenGrounded",
          value: 4.0,
          description: "Восстановление выносливости на земле.",
        },
        {
          key: "glideEnterStamina",
          value: 0.0,
          description: "Порог/затрата выносливости для входа в планирование.",
        },
        {
          key: "forcedGlideAngleDegrees",
          value: 30.0,
          description: "Угол планирования в градусах.",
        },
        {
          key: "forcedClimbAngleDegrees",
          value: 45.0,
          description: "Угол набора высоты в градусах.",
        },
        {
          key: "ignoreTakeoffInputPitchDegrees",
          value: 20.0,
          description: "Порог угла наклона при взлёте.",
        },
        {
          key: "wanderMinDistance",
          value: 15.0,
          description: "Минимальная дистанция блуждания.",
        },
        {
          key: "wanderMaxDistance",
          value: 30.0,
          description: "Максимальная дистанция блуждания.",
        },
        {
          key: "wanderMinAltitude",
          value: 8,
          description: "Минимальная высота полёта при блуждании.",
        },
        {
          key: "wanderMaxAltitude",
          value: 20,
          description: "Максимальная высота полёта при блуждании.",
        },
      ],
    },
    {
      id: "seaSerpent",
      title: "seaSerpent",
      subtitle: "Морские змеи: спавн, урон, грифинг и древний модификатор",
      defaultOpen: false,
      entries: [
        { key: "spawnChance", value: 0.004, description: "Шанс спавна морского змея." },
        {
          key: "griefing",
          value: false,
          description: "Разрешить ли морскому змею разрушать блоки.",
        },
        { key: "baseHealth", value: 20.0, description: "Базовое здоровье морского змея." },
        { key: "attackDamage", value: 4.0, description: "Базовый урон морского змея." },
        {
          key: "normalModifier",
          value: 1.0,
          description: "Множитель характеристик обычных морских змей.",
        },
        {
          key: "ancientModifier",
          value: 1.5,
          description: "Множитель характеристик древних морских змей.",
        },
      ],
    },
    {
      id: "lich",
      title: "lich",
      subtitle: "Личи: спавн и вес появления",
      defaultOpen: false,
      entries: [
        { key: "spawn", value: true, description: "Разрешить спавн личей." },
        { key: "spawnWeight", value: 4, description: "Вес спавна личей." },
        { key: "spawnChance", value: 0.1, description: "Шанс спавна личей." },
      ],
    },
    {
      id: "hydra",
      title: "hydra",
      subtitle: "Гидры: здоровье и боевые параметры",
      defaultOpen: false,
      entries: [
        { key: "maxHealth", value: 250.0, description: "Максимальное здоровье гидры." },
      ],
    },
    {
      id: "hippocampus",
      title: "hippocampus",
      subtitle: "Гиппокампы: спавн, плавание и потоки пузырей",
      defaultOpen: false,
      entries: [
        { key: "spawnChance", value: 0.025, description: "Шанс спавна гиппокампов." },
        { key: "swimSpeedMod", value: 1.0, description: "Множитель скорости плавания." },
        {
          key: "bubbleColumnImmunity",
          value: false,
          description: "Невосприимчивость к потокам пузырей.",
        },
      ],
    },
    {
      id: "ghost",
      title: "ghost",
      subtitle: "Призраки: спавн после смертей, сундуки и характеристики",
      defaultOpen: false,
      entries: [
        { key: "maxHealth", value: 30.0, description: "Максимальное здоровье призрака." },
        { key: "attackDamage", value: 3.0, description: "Урон атак призрака." },
        {
          key: "fromPlayerDeaths",
          value: true,
          description: "Могут ли призраки появляться после гибели игроков.",
        },
        {
          key: "alwaysSpawnFromChest",
          value: false,
          description: "Всегда ли призывать призрака при открытии сундука в структурах.",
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
        },
        {
          key: "dragonIceAbility",
          value: true,
          description: "Способность ледяного оружия/инструментов драконов.",
        },
        {
          key: "dragonLightningAbility",
          value: true,
          description: "Способность грозового оружия/инструментов драконов.",
        },
        {
          key: "dragonsteelFireDuration",
          value: 15,
          description: "Длительность огненного эффекта драконьей стали.",
        },
        {
          key: "dragonBloodFireDuration",
          value: 5,
          description: "Длительность огненного эффекта крови дракона.",
        },
        {
          key: "dragonsteelFrozenDuration",
          value: 300,
          description: "Длительность заморозки у оружия из ледяной драконьей стали.",
        },
        {
          key: "dragonBloodFrozenDuration",
          value: 100,
          description: "Длительность заморозки у оружия из крови ледяного дракона.",
        },
        {
          key: "phantasmalBladeAbility",
          value: true,
          description: "Способность призрачного клинка (Phantasmal Blade).",
        },
        {
          key: "dragonLightningSearchRange",
          value: 10.0,
          description: "Радиус поиска целей для цепной молнии драконьей стали.",
        },
        {
          key: "dragonLightningDamageReduction",
          value: 0.5,
          description: "Коэффициент затухания/снижения урона молнии.",
        },
        {
          key: "dragonLightningMaxSearchCount",
          value: 10,
          description: "Максимум целей для молнии.",
        },
        {
          key: "pixieWandCooldown",
          value: 5,
          description: "Перезарядка жезла пикси.",
        },
        {
          key: "pixieChargeEffectDuration",
          value: 100,
          description: "Длительность эффекта заряда пикси.",
        },
        {
          key: "hydraHeartRegenDuration",
          value: 900,
          description: "Длительность регенерации от сердца гидры.",
        },
        {
          key: "hydraHeartNerfedBrackets",
          value: false,
          description: "Ослабленный режим работы сердца гидры.",
        },
        {
          key: "deathwormGauntletRange",
          value: 5.0,
          description: "Дальность действия перчатки песчаного червя.",
        },
        {
          key: "deathwormGauntletKnockbackMin",
          value: 0.5,
          description: "Минимальное отбрасывание у перчатки песчаного червя.",
        },
        {
          key: "deathwormGauntletKnockbackMax",
          value: 0.5,
          description: "Максимальное отбрасывание у перчатки песчаного червя.",
        },
        {
          key: "deathwormGauntletRayTargeting",
          value: false,
          description: "Нацеливание лучом (ray targeting) для перчатки песчаного червя.",
        },
      ],
    },
    {
      id: "armors",
      title: "armors",
      subtitle: "Броня: драконья сталь, чешуя, тролль, страж приливов и слоты",
      defaultOpen: false,
      entries: [
        {
          key: "dragonSteelBaseDamage",
          value: 18.0,
          description: "Базовый урон снаряжения/оружия из драконьей стали.",
        },
        {
          key: "dragonSteelBaseDurability",
          value: 8000,
          description: "Базовая прочность снаряжения из драконьей стали.",
        },
        {
          key: "dragonsteelArmorToughness",
          value: 4.0,
          description: "Показатель вязкости (toughness) брони из драконьей стали.",
        },
        {
          key: "dragonsteelHelmetArmor",
          value: 5,
          description: "Очки защиты шлема из драконьей стали.",
        },
        {
          key: "dragonsteelHelmetDurability",
          value: 1760,
          description: "Прочность шлема из драконьей стали.",
        },
        {
          key: "dragonsteelChestplateArmor",
          value: 9,
          description: "Очки защиты нагрудника из драконьей стали.",
        },
        {
          key: "dragonsteelChestplateDurability",
          value: 2560,
          description: "Прочность нагрудника из драконьей стали.",
        },
        {
          key: "dragonsteelLeggingsArmor",
          value: 7,
          description: "Очки защиты поножей из драконьей стали.",
        },
        {
          key: "dragonsteelLeggingsDurability",
          value: 2400,
          description: "Прочность поножей из драконьей стали.",
        },
        {
          key: "dragonsteelBootsArmor",
          value: 5,
          description: "Очки защиты ботинок из драконьей стали.",
        },
        {
          key: "dragonsteelBootsDurability",
          value: 2080,
          description: "Прочность ботинок из драконьей стали.",
        },
        {
          key: "dragonsteelArmorEnchantability",
          value: 30,
          description: "Зачаровываемость брони из драконьей стали.",
        },
        {
          key: "dragonsteelArmorKnockbackResistance",
          value: 0.1,
          description: "Сопротивление отбрасыванию брони из драконьей стали.",
        },
        {
          key: "dragonScaleBreathReduction",
          value: true,
          description: "Снижение урона дыханием драконов в чешуйчатой броне.",
        },
        {
          key: "dragonSteelBreathReduction",
          value: true,
          description: "Снижение урона дыханием драконов в броне из драконьей стали.",
        },
        {
          key: "trollProjectileReduction",
          value: true,
          description: "Снижение урона от снарядов в броне тролля.",
        },
        {
          key: "tideGuardianEffects",
          value: true,
          description: "Эффекты комплекта стража приливов (Tide Guardian).",
        },
        {
          key: "cosmeticArmorUnbreakable",
          value: false,
          description: "Неразрушимость декоративной/косметической брони.",
        },
        {
          key: "dragonScaleProtection",
          value: [5, 7, 9, 5],
          description: "Защита чешуйчатой брони по слотам [шлем, нагрудник, поножи, ботинки].",
        },
        {
          key: "trollProtection",
          value: [2, 5, 7, 3],
          description: "Защита брони тролля по слотам [шлем, нагрудник, поножи, ботинки].",
        },
        {
          key: "copperProtection",
          value: [1, 3, 4, 2],
          description: "Защита медной брони по слотам [шлем, нагрудник, поножи, ботинки].",
        },
        {
          key: "silverProtection",
          value: [1, 4, 5, 2],
          description: "Защита серебряной брони по слотам [шлем, нагрудник, поножи, ботинки].",
        },
        {
          key: "deathwormProtection",
          value: [2, 5, 7, 3],
          description: "Защита брони песчаного червя по слотам [шлем, нагрудник, поножи, ботинки].",
        },
        {
          key: "tideGuardianProtection",
          value: [4, 7, 8, 4],
          description: "Защита брони стража приливов по слотам [шлем, нагрудник, поножи, ботинки].",
        },
        {
          key: "dragonScaleToughness",
          value: 2.0,
          description: "Вязкость чешуйчатой брони.",
        },
        {
          key: "trollToughness",
          value: 1.0,
          description: "Вязкость брони тролля.",
        },
        {
          key: "deathwormToughness",
          value: 1.5,
          description: "Вязкость брони песчаного червя.",
        },
        {
          key: "tideGuardianToughness",
          value: 2.5,
          description: "Вязкость брони стража приливов.",
        },
      ],
    },
    {
      id: "worldgen",
      title: "worldgen",
      subtitle: "Генерация мира: логова драконов, храмы, деревни и дистанции",
      defaultOpen: false,
      entries: [
        {
          key: "dangerousDistanceLimit",
          value: 650.0,
          description: "Дистанция/порог генерации опасных структур от точки отсчёта.",
        },
        {
          key: "generateFireDragonCaveChance",
          value: 0.36,
          description: "Шанс генерации пещеры огненного дракона.",
        },
        {
          key: "generateFireDragonRoostChance",
          value: 0.31,
          description: "Шанс генерации логова/насеста огненного дракона.",
        },
        {
          key: "generateIceDragonCaveChance",
          value: 0.31,
          description: "Шанс генерации пещеры ледяного дракона.",
        },
        {
          key: "generateIceDragonRoostChance",
          value: 0.27,
          description: "Шанс генерации логова/насеста ледяного дракона.",
        },
        {
          key: "generateLightningDragonCaveChance",
          value: 0.3,
          description: "Шанс генерации пещеры грозового дракона.",
        },
        {
          key: "generateLightningDragonRoostChance",
          value: 0.32,
          description: "Шанс генерации логова/насеста грозового дракона.",
        },
        {
          key: "generateCyclopsCaveChance",
          value: 0.33,
          description: "Шанс генерации пещеры циклопа.",
        },
        {
          key: "generateGorgonTempleChance",
          value: 0.5,
          description: "Шанс генерации храма горгоны.",
        },
        {
          key: "generateGraveYardChance",
          value: 0.5,
          description: "Шанс генерации кладбища.",
        },
        {
          key: "generateHydraCaveChance",
          value: 0.29,
          description: "Шанс генерации пещеры гидры.",
        },
        {
          key: "generateMausoleumChance",
          value: 0.5,
          description: "Шанс генерации мавзолея.",
        },
        {
          key: "generatePixieVillageChance",
          value: 0.2,
          description: "Шанс генерации деревни пикси.",
        },
        {
          key: "generateSirenIslandChance",
          value: 0.37,
          description: "Шанс генерации острова сирен.",
        },
        {
          key: "dragonCaveYOffset",
          value: 0,
          description: "Смещение по высоте (Y) для пещер драконов.",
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
          description: "Включает искатели драконов (Dragon Seekers) для поиска драконов поблизости.",
        },
        {
          key: "dreadQueenMaxHealth",
          value: 750.0,
          description: "Максимальное здоровье Королевы ужаса (Dread Queen).",
        },
      ],
    },
  ],
};
