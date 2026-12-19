// src/pages/mc-configs-page/data/mods/dndesires-server.ts

import type { McConfigFileData } from "../../mc-configs.types";

export const dndesiresServerConfig: McConfigFileData = {
  id: "dndesires-server",
  fileName: "dndesires-server.toml",
  title: "Create: Desires 2 Dream",
  summary:
    "Серверный конфиг Create: Desires 2 Dream: генерация мира и кинетические механизмы.",
  blocks: [
    {
      id: "server",
      title: "[server]",
      subtitle: "# Configs for the World",
      defaultOpen: true,
      entries: [
        {
          key: "chanceForOreStone",
          value: 8,
          defaultValue: 25,
          range: "1 ~ 100",
          description:
            "Шанс появления рудного камня поверх коренной породы при генерации молочного камня.",
          status: "actual",
        },
        {
          key: "chanceForArtificialOreStone",
          value: 0,
          defaultValue: 5,
          range: "0 ~ 100",
          description:
            "Шанс появления рудного камня поверх искусственной коренной породы при генерации молочного камня.",
          status: "actual",
        },
      ],
    },
    {
      id: "kinetics",
      title: "[kinetics]",
      subtitle:
        "# Parameters and abilities of Create: Desires 2 Dream's kinetic mechanisms",
      defaultOpen: false,
      children: [
        {
          id: "kinetics-industrial-fan",
          title: "[kinetics.industrialFan]",
          subtitle: "# Industrial Fan",
          defaultOpen: true,
          entries: [
            {
              key: "fanPushDistance",
              value: 30,
              defaultValue: 30,
              range: "> 5",
              description:
                "Максимальная дистанция отталкивания сущностей вентилятором в блоках.",
              status: "base",
            },
            {
              key: "fanPullDistance",
              value: 30,
              defaultValue: 30,
              range: "> 5",
              description:
                "Максимальная дистанция притягивания сущностей вентилятором в блоках.",
              status: "base",
            },
            {
              key: "fanBlockCheckRate",
              value: 30,
              defaultValue: 30,
              range: "> 10",
              description:
                "Интервал в игровых тиках между проверками препятствий воздушному потоку вентилятора.",
              status: "base",
            },
            {
              key: "fanRotationArgmax",
              value: 256,
              defaultValue: 256,
              range: "> 64",
              description:
                "[in Revolutions per Minute] Скорость вращения, при которой достигаются максимальные характеристики вентилятора.",
              status: "base",
            },
            {
              key: "fanProcessingTime",
              value: 75,
              defaultValue: 75,
              range: "> 0",
              description:
                "Число игровых тиков для срабатывания рецепта обработки потоком вентилятора.",
              status: "base",
            },
          ],
        },
        {
          id: "kinetics-stress-values",
          title: "[kinetics.stressValues]",
          subtitle: "# Fine tune the kinetic stats of individual components",
          defaultOpen: true,
          children: [
            {
              id: "kinetics-stress-impact",
              title: "[kinetics.stressValues.impact]",
              subtitle:
                "# [in Stress Units] Individual stress impact (doubles per speed step)",
              defaultOpen: false,
              entries: [
                { key: "hydraulic_press", value: 16.0, status: "base" },
                { key: "omni_speed_controller", value: 0.0, status: "base" },
                { key: "inverse_gearshift", value: 0.0, status: "base" },
                { key: "omni_gearbox", value: 0.0, status: "base" },
                { key: "spud_sentry", value: 16.0, status: "base" },
                { key: "gold_mixer", value: 8.0, status: "base" },
                { key: "industrial_fan", value: 4.0, status: "base" },
                { key: "multimeter", value: 0.0, status: "base" },
              ],
            },
            {
              id: "kinetics-stress-capacity",
              title: "[kinetics.stressValues.capacity]",
              subtitle: "# [in Stress Units] Source stress capacity",
              defaultOpen: false,
              entries: [
                { key: "cog_crank", value: 8.0, status: "base" },
                { key: "large_cog_crank", value: 8.0, status: "base" },
                { key: "creative_gear_motor", value: 16384.0, status: "base" },
                { key: "industrial_fan", value: 16.0, status: "base" },
                { key: "stirling_engine", value: 1024.0, status: "base" },
              ],
            },
          ],
        },
      ],
    },
  ],
};
