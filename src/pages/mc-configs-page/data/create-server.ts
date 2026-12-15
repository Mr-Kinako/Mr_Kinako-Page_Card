// src/pages/mc-configs-page/data/create-server.ts

import type { McConfigFileData } from "../mc-configs.types";

export const createServerConfig: McConfigFileData = {
  id: "create-server",
  fileName: "create-server.toml",
  modName: "Create",
  summary:
    "Серверный конфиг Create: инфраструктура, рецепты, кинетика, стресс-нагрузки, жидкости, логистика, схемы, экипировка и поезда.",
  blocks: [
    {
      id: "infrastructure",
      title: "[infrastructure]",
      subtitle: "# The Backbone of Create",
      defaultOpen: false,
      entries: [
        {
          key: "tickrateSyncTimer",
          value: 20,
          defaultValue: 20,
          range: "> 5",
          description:
            "[in Ticks] Время ожидания сервера перед отправкой пакетов синхронизации тикрейта (помогает точнее отображать анимации при TPS ниже 20).",
        },
      ],
    },
    {
      id: "recipes",
      title: "[recipes]",
      subtitle: "# Packmakers' control panel for internal recipe compat",
      defaultOpen: false,
      entries: [
        {
          key: "bulkPressing",
          value: false,
          defaultValue: false,
          description:
            "Разрешить механическому прессу обрабатывать целые стаки за раз.",
        },
        {
          key: "bulkCutting",
          value: false,
          defaultValue: false,
          description:
            "Разрешить механической пиле обрабатывать целые стаки за раз.",
        },
        {
          key: "allowBrewingInMixer",
          value: true,
          defaultValue: true,
          description:
            "Разрешить варку поддерживаемых зелий связкой механического миксера и бассейна.",
        },
        {
          key: "allowShapelessInMixer",
          value: true,
          defaultValue: true,
          description:
            "Разрешить обработку любых бесформенных рецептов крафта через миксер и бассейн.",
        },
        {
          key: "allowShapedSquareInPress",
          value: true,
          defaultValue: true,
          description:
            "Разрешить обработку любых однокомпонентных рецептов 2x2 или 3x3 через пресс и бассейн.",
        },
        {
          key: "allowRegularCraftingInCrafter",
          value: true,
          defaultValue: true,
          description:
            "Разрешить любые стандартные рецепты крафта через механические сборщики.",
        },
        {
          key: "maxFireworkIngredientsInCrafter",
          value: 9,
          defaultValue: 9,
          range: "> 1",
          description:
            "Максимальное количество ингредиентов при крафте фейерверков в механических сборщиках.",
        },
        {
          key: "allowStonecuttingOnSaw",
          value: true,
          defaultValue: true,
          description:
            "Разрешить любые рецепты камнереза на механической пиле.",
        },
        {
          key: "allowCastingBySpout",
          value: true,
          defaultValue: true,
          description:
            "Разрешить носикам взаимодействовать с литейными столами и бассейнами из Tinkers' Construct.",
        },
        {
          key: "displayLogStrippingRecipes",
          value: true,
          defaultValue: true,
          description:
            "Показывать ванильные взаимодействия обтёсывания брёвен в JEI.",
        },
        {
          key: "lightSourceCountForRefinedRadiance",
          value: 10,
          defaultValue: 10,
          range: "> 1",
          description:
            "Количество уничтоженных источников света до превращения хроматического сплава в утончённое сияние.",
        },
        {
          key: "enableRefinedRadianceRecipe",
          value: true,
          defaultValue: true,
          description:
            "Разрешить стандартные рецепты утончённого сияния в мире.",
        },
        {
          key: "enableShadowSteelRecipe",
          value: true,
          defaultValue: true,
          description:
            "Разрешить стандартный рецепт теневой стали в мире.",
        },
      ],
    },
    {
      id: "kinetics",
      title: "[kinetics]",
      subtitle: "# Parameters and abilities of Create's kinetic mechanisms",
      defaultOpen: false,
      entries: [
        {
          key: "disableStress",
          value: false,
          defaultValue: false,
          description: "Полностью отключить механику стресса.",
        },
        {
          key: "maxBeltLength",
          value: 20,
          defaultValue: 20,
          range: "> 5",
          description: "Максимальная длина механической ленты в блоках.",
        },
        {
          key: "maxChainConveyorLength",
          value: 20,
          defaultValue: 32,
          range: "> 5",
          description: "Максимальная длина соединений цепного конвейера в блоках.",
        },
        {
          key: "maxChainConveyorConnections",
          value: 4,
          defaultValue: 4,
          range: "> 1",
          description:
            "Максимальное число соединений для каждого цепного конвейера.",
        },
        {
          key: "crushingDamage",
          value: 4,
          defaultValue: 4,
          range: "> 0",
          description: "Урон от активных дробильных колёс.",
        },
        {
          key: "maxRotationSpeed",
          value: 256,
          defaultValue: 256,
          range: "> 64",
          description:
            "[in Revolutions per Minute] Максимально разрешённая скорость вращения для любого кинетического блока.",
        },
        {
          key: "ignoreDeployerAttacks",
          value: '"CREEPERS"',
          description:
            "Какие мобы игнорируют атаки развёртывателей (Allowed Values: ALL, CREEPERS, NONE).",
        },
        {
          key: "kineticValidationFrequency",
          value: 60,
          defaultValue: 60,
          range: "> 5",
          description:
            "Интервал в игровых тиках между проверками актуальности источника у кинетических блоков.",
        },
        {
          key: "crankHungerMultiplier",
          value: 0.009999999776482582,
          defaultValue: 0.009999999776482582,
          range: "0.0 ~ 1.0",
          description:
            "Множитель истощения от скорости при вращении рукоятки.",
        },
        {
          key: "minimumWindmillSails",
          value: 8,
          defaultValue: 8,
          range: "> 0",
          description:
            "Число блоков парусов, необходимое для успешной сборки ветряной мельницы.",
        },
        {
          key: "windmillSailsPerRPM",
          value: 8,
          defaultValue: 8,
          range: "> 1",
          description:
            "Число блоков парусов для увеличения скорости ветряной мельницы на 1 RPM.",
        },
        {
          key: "maxEjectorDistance",
          value: 32,
          defaultValue: 32,
          range: "> 0",
          description:
            "Максимальная дальность броска утяжелённого катапультировщика в блоках.",
        },
        {
          key: "ejectorScanInterval",
          value: 120,
          defaultValue: 120,
          range: "> 10",
          description:
            "Время в тиках до сканирования блоков на столкновение у запущенного катапультировщиком предмета.",
        },
      ],
      children: [
        {
          id: "kinetics-encased-fan",
          title: "[kinetics.encasedFan]",
          subtitle: "# Encased Fan",
          defaultOpen: false,
          entries: [
            {
              key: "fanPushDistance",
              value: 20,
              defaultValue: 20,
              range: "> 5",
              description:
                "Максимальная дистанция отталкивания сущностей вентилятором в блоках.",
            },
            {
              key: "fanPullDistance",
              value: 20,
              defaultValue: 20,
              range: "> 5",
              description:
                "Максимальная дистанция притягивания сущностей вентилятором в блоках.",
            },
            {
              key: "fanBlockCheckRate",
              value: 30,
              defaultValue: 30,
              range: "> 10",
              description:
                "Интервал в игровых тиках между проверками препятствий воздушному потоку вентилятора.",
            },
            {
              key: "fanRotationArgmax",
              value: 256,
              defaultValue: 256,
              range: "> 64",
              description:
                "[in Revolutions per Minute] Скорость вращения, при которой достигаются максимальные характеристики вентилятора.",
            },
            {
              key: "fanProcessingTime",
              value: 150,
              defaultValue: 150,
              range: "> 0",
              description:
                "Число игровых тиков для срабатывания рецепта обработки потоком вентилятора.",
            },
          ],
        },
        {
          id: "kinetics-contraptions",
          title: "[kinetics.contraptions]",
          subtitle: "# Moving Contraptions",
          defaultOpen: false,
          entries: [
            {
              key: "maxBlocksMoved",
              value: 2048,
              defaultValue: 2048,
              range: "> 1",
              description:
                "Максимальное число блоков в конструкции, перемещаемой поршнями, подшипниками и др.",
            },
            {
              key: "maxChassisRange",
              value: 16,
              defaultValue: 16,
              range: "> 1",
              description: "Максимальный радиус захвата шасси.",
            },
            {
              key: "maxPistonPoles",
              value: 64,
              defaultValue: 64,
              range: "> 1",
              description:
                "Максимальное число направляющих стержней позади механического поршня.",
            },
            {
              key: "maxRopeLength",
              value: 384,
              defaultValue: 384,
              range: "> 1",
              description: "Максимальная длина троса у тросового блока.",
            },
            {
              key: "maxCartCouplingLength",
              value: 32,
              defaultValue: 32,
              range: "> 1",
              description:
                "Максимально разрешённая дистанция между двумя сцепленными вагонетками.",
            },
            {
              key: "rollerFillDepth",
              value: 12,
              defaultValue: 12,
              range: "> 1",
              description:
                "Максимальная глубина заполнения блоков механическим катком.",
            },
            {
              key: "survivalContraptionPickup",
              value: true,
              defaultValue: true,
              description:
                "Можно ли поднимать конструкции на вагонетках в режиме выживания.",
            },
            {
              key: "movableSpawners",
              value: '"NO_PICKUP"',
              description:
                "Перемещение спавнеров конструкциями (Allowed Values: MOVABLE, NO_PICKUP, UNMOVABLE).",
            },
            {
              key: "amethystMovement",
              value: '"NO_PICKUP"',
              description:
                "Перемещение цветущего аметиста конструкциями (Allowed Values: MOVABLE, NO_PICKUP, UNMOVABLE).",
            },
            {
              key: "movableObsidian",
              value: '"UNMOVABLE"',
              description:
                "Перемещение обсидиана конструкциями (Allowed Values: MOVABLE, NO_PICKUP, UNMOVABLE).",
            },
            {
              key: "movableReinforcedDeepslate",
              value: '"UNMOVABLE"',
              description:
                "Перемещение укреплённого глубинного сланца конструкциями (Allowed Values: MOVABLE, NO_PICKUP, UNMOVABLE).",
            },
            {
              key: "moveItemsToStorage",
              value: true,
              defaultValue: true,
              description:
                "Складывать ли добытые или собранные конструкцией предметы в её хранилища.",
            },
            {
              key: "harvestPartiallyGrown",
              value: false,
              defaultValue: false,
              description:
                "Ломать ли жатвенным механизмом несозревшие культуры.",
            },
            {
              key: "harvesterReplants",
              value: true,
              defaultValue: true,
              description:
                "Пересаживать ли жатвенным механизмом культуры после сбора.",
            },
            {
              key: "minecartContraptionInContainers",
              value: false,
              defaultValue: false,
              description:
                "Можно ли класть конструкции на вагонетках в предметы-контейнеры.",
            },
            {
              key: "stabiliseStableContraptions",
              value: false,
              defaultValue: false,
              description:
                "[Technical] Создавать ли отдельную сущность для стабилизированных подшипников даже у неподвижных конструкций.",
            },
            {
              key: "syncPlayerPickupHitboxWithContraptionHitbox",
              value: false,
              defaultValue: false,
              description:
                "[Technical] Расширять ли хитбокс подбора игрока до размера хитбокса конструкции.",
            },
            {
              key: "noDropWhenContraptionReplaceBlocks",
              value: false,
              defaultValue: false,
              description:
                "Не ронять дроп, когда конструкция при установке замещает блоки в мире.",
            },
          ],
        },
        {
          id: "kinetics-stats",
          title: "[kinetics.stats]",
          subtitle:
            "# Configure speed/capacity levels for requirements and indicators",
          defaultOpen: false,
          entries: [
            {
              key: "mediumSpeed",
              value: 30.0,
              defaultValue: 30.0,
              range: "0.0 ~ 4096.0",
              description:
                "[in Revolutions per Minute] Минимальная скорость вращения для уровня 'medium'.",
            },
            {
              key: "fastSpeed",
              value: 100.0,
              defaultValue: 100.0,
              range: "0.0 ~ 65535.0",
              description:
                "[in Revolutions per Minute] Минимальная скорость вращения для уровня 'fast'.",
            },
            {
              key: "mediumStressImpact",
              value: 4.0,
              defaultValue: 4.0,
              range: "0.0 ~ 4096.0",
              description:
                "[in Stress Units] Минимальная нагрузка стресса для уровня 'medium'.",
            },
            {
              key: "highStressImpact",
              value: 8.0,
              defaultValue: 8.0,
              range: "0.0 ~ 65535.0",
              description:
                "[in Stress Units] Минимальная нагрузка стресса для уровня 'high'.",
            },
            {
              key: "mediumCapacity",
              value: 256.0,
              defaultValue: 256.0,
              range: "0.0 ~ 4096.0",
              description:
                "[in Stress Units] Минимальный добавляемый запас мощности источниками для уровня 'medium'.",
            },
            {
              key: "highCapacity",
              value: 1024.0,
              defaultValue: 1024.0,
              range: "0.0 ~ 65535.0",
              description:
                "[in Stress Units] Минимальный добавляемый запас мощности источниками для уровня 'high'.",
            },
          ],
          children: [
            {
              id: "kinetics-stress-v2",
              title: "[kinetics.stressValues.v2]",
              subtitle: "# Fine tune the kinetic stats of individual components",
              defaultOpen: false,
              children: [
                {
                  id: "kinetics-stress-v2-impact",
                  title: "[kinetics.stressValues.v2.impact]",
                  subtitle:
                    "# [in Stress Units] Individual stress impact (doubles per speed step)",
                  defaultOpen: false,
                  entries: [
                    { key: "brass_encased_shaft", value: 0.0 },
                    { key: "turntable", value: 4.0 },
                    { key: "clutch", value: 0.0 },
                    { key: "mechanical_mixer", value: 4.0 },
                    { key: "gearbox", value: 0.0 },
                    { key: "mechanical_bearing", value: 4.0 },
                    { key: "copper_backtank", value: 4.0 },
                    { key: "hose_pulley", value: 4.0 },
                    { key: "display_board", value: 0.0 },
                    { key: "crushing_wheel", value: 8.0 },
                    { key: "adjustable_chain_gearshift", value: 0.0 },
                    { key: "millstone", value: 4.0 },
                    { key: "rotation_speed_controller", value: 0.0 },
                    { key: "sticky_mechanical_piston", value: 4.0 },
                    { key: "mechanical_crafter", value: 2.0 },
                    { key: "deployer", value: 4.0 },
                    { key: "elevator_pulley", value: 4.0 },
                    { key: "stressometer", value: 0.0 },
                    { key: "cogwheel", value: 0.0 },
                    { key: "encased_chain_drive", value: 0.0 },
                    { key: "belt", value: 0.0 },
                    { key: "brass_encased_large_cogwheel", value: 0.0 },
                    { key: "weighted_ejector", value: 2.0 },
                    { key: "chain_conveyor", value: 1.0 },
                    { key: "mechanical_saw", value: 4.0 },
                    { key: "flywheel", value: 0.0 },
                    { key: "mechanical_piston", value: 4.0 },
                    { key: "speedometer", value: 0.0 },
                    { key: "brass_encased_cogwheel", value: 0.0 },
                    { key: "clockwork_bearing", value: 4.0 },
                    { key: "mechanical_press", value: 8.0 },
                    { key: "mechanical_drill", value: 4.0 },
                    { key: "andesite_encased_shaft", value: 0.0 },
                    { key: "netherite_backtank", value: 4.0 },
                    { key: "mechanical_arm", value: 2.0 },
                    { key: "sequenced_gearshift", value: 0.0 },
                    { key: "andesite_encased_large_cogwheel", value: 0.0 },
                    { key: "shaft", value: 0.0 },
                    { key: "cuckoo_clock", value: 1.0 },
                    { key: "gearshift", value: 0.0 },
                    { key: "rope_pulley", value: 4.0 },
                    { key: "andesite_encased_cogwheel", value: 0.0 },
                    { key: "large_cogwheel", value: 0.0 },
                    { key: "encased_fan", value: 2.0 },
                    { key: "mysterious_cuckoo_clock", value: 1.0 },
                    { key: "gantry_shaft", value: 0.0 },
                    { key: "mechanical_pump", value: 4.0 },
                  ],
                },
                {
                  id: "kinetics-stress-v2-capacity",
                  title: "[kinetics.stressValues.v2.capacity]",
                  subtitle: "# [in Stress Units] Source stress capacity",
                  defaultOpen: false,
                  entries: [
                    { key: "steam_engine", value: 1024.0 },
                    { key: "water_wheel", value: 32.0 },
                    { key: "copper_valve_handle", value: 8.0 },
                    { key: "hand_crank", value: 8.0 },
                    { key: "creative_motor", value: 16384.0 },
                    { key: "large_water_wheel", value: 128.0 },
                    { key: "windmill_bearing", value: 512.0 },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "fluids",
      title: "[fluids]",
      subtitle: "# Create's liquid manipulation tools",
      defaultOpen: false,
      entries: [
        {
          key: "fluidTankCapacity",
          value: 8,
          defaultValue: 8,
          range: "> 1",
          description: "[in Buckets] Объём жидкости в резервуаре на один блок.",
        },
        {
          key: "fluidTankMaxHeight",
          value: 32,
          defaultValue: 32,
          range: "> 1",
          description: "[in Blocks] Максимальная высота резервуара жидкости.",
        },
        {
          key: "mechanicalPumpRange",
          value: 16,
          defaultValue: 16,
          range: "> 1",
          description:
            "[in Blocks] Максимальная дистанция подачи или откачки жидкости механическим насосом с каждой стороны.",
        },
        {
          key: "hosePulleyRange",
          value: 128,
          defaultValue: 128,
          range: "> 1",
          description:
            "[in Blocks] Максимальная дистанция забора блоков жидкости шланговым блоком.",
        },
        {
          key: "hosePulleyBlockThreshold",
          value: 10000,
          defaultValue: 10000,
          range: "> -1",
          description:
            "[in Blocks] [-1 to disable this behaviour] Минимум блоков жидкости, который должен найти шланговый блок, чтобы считать источник бесконечным.",
        },
        {
          key: "fillInfinite",
          value: false,
          defaultValue: false,
          description:
            "Продолжать ли заполнять источники выше порога бесконечности с помощью шланговых блоков.",
        },
        {
          key: "bottomlessFluidMode",
          value: '"ALLOW_BY_TAG"',
          description:
            "Какие жидкости можно выкачивать бесконечно (Allowed Values: ALLOW_ALL, DENY_ALL, ALLOW_BY_TAG, DENY_BY_TAG).",
        },
        {
          key: "fluidFillPlaceFluidSourceBlocks",
          value: true,
          defaultValue: true,
          description:
            "Разрешать ли шланговым блокам размещать блоки источников жидкости.",
        },
        {
          key: "pipesPlaceFluidSourceBlocks",
          value: true,
          defaultValue: true,
          description:
            "Разрешать ли открытым трубам размещать блоки источников жидкости.",
        },
      ],
    },
    {
      id: "logistics",
      title: "[logistics]",
      subtitle: "# Tweaks for logistical components",
      defaultOpen: false,
      entries: [
        {
          key: "defaultExtractionTimer",
          value: 8,
          defaultValue: 8,
          range: "> 1",
          description:
            "Число тиков ожидания воронки между переносами предметов без повторной активации редстоуном.",
        },
        {
          key: "psiTimeout",
          value: 60,
          defaultValue: 60,
          range: "> 1",
          description:
            "Число тиков ожидания портативного интерфейса хранилища перед тем как отпустить конструкцию.",
        },
        {
          key: "mechanicalArmRange",
          value: 5,
          defaultValue: 5,
          range: "> 1",
          description:
            "Максимальная дистанция действия механической руки в блоках.",
        },
        {
          key: "packagePortRange",
          value: 5,
          defaultValue: 5,
          range: "> 1",
          description:
            "Максимальная дистанция установки почтового порта от цели в блоках.",
        },
        {
          key: "linkRange",
          value: 256,
          defaultValue: 256,
          range: "> 1",
          description:
            "Максимально возможная дальность связей редстоун-линков в блоках.",
        },
        {
          key: "displayLinkRange",
          value: 64,
          defaultValue: 64,
          range: "> 1",
          description:
            "Максимально возможная дистанция между инфо-линком и целевым блоком в блоках.",
        },
        {
          key: "vaultCapacity",
          value: 20,
          defaultValue: 20,
          range: "1 ~ 2048",
          description:
            "Общее число стаков, которое вмещает хранилище на один блок размера.",
        },
        {
          key: "chainConveyorCapacity",
          value: 20,
          defaultValue: 20,
          range: "> 1",
          description:
            "Число посылок, которое цепной конвейер может нести одновременно.",
        },
        {
          key: "brassTunnelTimer",
          value: 10,
          defaultValue: 10,
          range: "1 ~ 10",
          description:
            "Число тиков ожидания латунного туннеля между распределениями.",
        },
        {
          key: "factoryGaugeTimer",
          value: 100,
          defaultValue: 100,
          range: "> 5",
          description:
            "Число тиков ожидания заводского датчика между запросами.",
        },
        {
          key: "seatHostileMobs",
          value: true,
          defaultValue: true,
          description:
            "Садятся ли враждебные мобы на сиденье при проходе рядом.",
        },
      ],
    },
    {
      id: "schematics",
      title: "[schematics]",
      subtitle: "# Everything related to Schematic tools",
      defaultOpen: false,
      entries: [
        {
          key: "creativePrintIncludesAir",
          value: false,
          defaultValue: false,
          description:
            "Должна ли печать схемы напрямую в творческом режиме заменять блоки мира на воздух.",
        },
        {
          key: "maxSchematics",
          value: 10,
          defaultValue: 10,
          range: "> 1",
          description:
            "Число загружаемых игроком схем до перезаписи предыдущих.",
        },
        {
          key: "maxTotalSchematicSize",
          value: 1536,
          defaultValue: 256,
          range: "> 16",
          description:
            "[in KiloBytes] Максимально разрешённый размер загружаемых схем.",
        },
        {
          key: "maxSchematicPacketSize",
          value: 32767,
          defaultValue: 1024,
          range: "256 ~ 32767",
          description:
            "[in Bytes] Максимальный размер пакета, на которые разбиваются загружаемые схемы.",
        },
        {
          key: "schematicIdleTimeout",
          value: 600,
          defaultValue: 600,
          range: "> 100",
          description:
            "Число игровых тиков без новых пакетов до отмены активной загрузки схемы.",
        },
      ],
      children: [
        {
          id: "schematics-schematicannon",
          title: "[schematics.schematicannon]",
          subtitle: "# Schematicannon",
          defaultOpen: false,
          entries: [
            {
              key: "schematicannonDelay",
              value: 10,
              defaultValue: 10,
              range: "> 1",
              description:
                "Число игровых тиков между выстрелами пушки (больше = медленнее).",
            },
            {
              key: "schematicannonShotsPerGunpowder",
              value: 400,
              defaultValue: 400,
              range: "> 1",
              description:
                "Число блоков, которое схемная пушка может напечатать за один порох.",
            },
          ],
        },
      ],
    },
    {
      id: "equipment",
      title: "[equipment]",
      subtitle: "# Equipment and gadgets added by Create",
      defaultOpen: false,
      entries: [
        {
          key: "maxSymmetryWandRange",
          value: 50,
          defaultValue: 50,
          range: "> 10",
          description:
            "Максимальная дистанция до активного зеркала для срабатывания жезла симметрии.",
        },
        {
          key: "placementAssistRange",
          value: 12,
          defaultValue: 12,
          range: "> 3",
          description:
            "Максимальная дистанция от точки взаимодействия до блока при помощи в установке.",
        },
        {
          key: "toolboxRange",
          value: 10,
          defaultValue: 10,
          range: "> 1",
          description:
            "Максимальная дистанция взаимодействия ящика инструментов с инвентарями игроков.",
        },
        {
          key: "airInBacktank",
          value: 900,
          defaultValue: 900,
          range: "> 1",
          description:
            "Максимальный запас воздуха в баке (в секундах подводного дыхания).",
        },
        {
          key: "enchantedBacktankCapacity",
          value: 300,
          defaultValue: 300,
          range: "> 1",
          description:
            "Объём воздуха, добавляемый каждым уровнем чар «Ёмкость» на баке.",
        },
        {
          key: "maxExtendoGripActions",
          value: 1000,
          defaultValue: 1000,
          range: "> 0",
          description:
            "Число бесплатных действий удлинителя руки от одного полного медного бака (0 — неразрушимо).",
        },
        {
          key: "maxPotatoCannonShots",
          value: 200,
          defaultValue: 200,
          range: "> 0",
          description:
            "Число бесплатных выстрелов картофелемёта от одного полного медного бака (0 — неразрушимо).",
        },
      ],
    },
    {
      id: "trains",
      title: "[trains]",
      subtitle: "# Create's builtin Railway systems",
      defaultOpen: false,
      entries: [
        {
          key: "trainsCauseDamage",
          value: true,
          defaultValue: true,
          description:
            "Могут ли движущиеся поезда наносить урон при столкновении мобам и игрокам.",
        },
        {
          key: "maxTrackPlacementLength",
          value: 32,
          defaultValue: 32,
          range: "> 16",
          description:
            "Максимальная длина рельсового пути, укладываемого за одну партию или поворот.",
        },
        {
          key: "maxAssemblyLength",
          value: 128,
          defaultValue: 128,
          range: "5 ~ 512",
          description:
            "Максимальная длина сборочного пути на станции поезда.",
        },
        {
          key: "maxBogeyCount",
          value: 20,
          defaultValue: 20,
          range: "1 ~ 200",
          description:
            "Максимальное число колёсных пар (богги), собранных в одном поезде.",
        },
        {
          key: "manualTrainSpeedModifier",
          value: 0.75,
          defaultValue: 0.75,
          range: "0.0 ~ 3.4028234663852886E38",
          description:
            "Относительная скорость поезда при ручном управлении по сравнению с расписанием.",
        },
      ],
      children: [
        {
          id: "trains-train-stats",
          title: "[trains.trainStats]",
          subtitle: "# Standard Trains",
          defaultOpen: false,
          entries: [
            {
              key: "trainTopSpeed",
              value: 28.0,
              defaultValue: 28.0,
              range: "0.0 ~ 3.4028234663852886E38",
              description:
                "[in Blocks/Second] Максимальная скорость любого собранного поезда.",
            },
            {
              key: "trainTurningTopSpeed",
              value: 14.0,
              defaultValue: 14.0,
              range: "0.0 ~ 3.4028234663852886E38",
              description:
                "[in Blocks/Second] Максимальная скорость поезда на повороте.",
            },
            {
              key: "trainAcceleration",
              value: 3.0,
              defaultValue: 3.0,
              range: "0.0 ~ 3.4028234663852886E38",
              description:
                "[in Blocks/Second²] Ускорение любого собранного поезда.",
            },
          ],
        },
        {
          id: "trains-powered-train-stats",
          title: "[trains.poweredTrainStats]",
          subtitle: "# Powered Trains",
          defaultOpen: false,
          entries: [
            {
              key: "poweredTrainTopSpeed",
              value: 40.0,
              defaultValue: 40.0,
              range: "0.0 ~ 3.4028234663852886E38",
              description:
                "[in Blocks/Second] Максимальная скорость поездов с тягой.",
            },
            {
              key: "poweredTrainTurningTopSpeed",
              value: 20.0,
              defaultValue: 20.0,
              range: "0.0 ~ 3.4028234663852886E38",
              description:
                "[in Blocks/Second] Максимальная скорость поездов с тягой на повороте.",
            },
            {
              key: "poweredTrainAcceleration",
              value: 3.0,
              defaultValue: 3.0,
              range: "0.0 ~ 3.4028234663852886E38",
              description:
                "[in Blocks/Second²] Ускорение поездов с тягой.",
            },
          ],
        },
      ],
    },
  ],
};
