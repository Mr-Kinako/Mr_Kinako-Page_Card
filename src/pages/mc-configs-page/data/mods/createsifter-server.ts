// src/pages/mc-configs-page/data/mods/createsifter-server.ts

import type { McConfigFileData } from "../../mc-configs.types";

export const createSifterServerConfig: McConfigFileData = {
  id: "createsifter-server",
  fileName: "createsifter-server.toml",
  title: "Create Sifter",
  summary:
    "Актуальный конфиг Create Sifter: сито, латунное сито, сетки и стресс-нагрузка.",
  blocks: [
    {
      id: "sifter",
      title: "[Sifter]",
      subtitle: "# Sifter",
      defaultOpen: true,
      entries: [
        {
          key: "minimumSpeed",
          value: 64.0,
          defaultValue: 1.0,
          range: "1.0 ~ 3.4028234663852886E38",
          description: "Минимально требуемая скорость вращения.",
          status: "fresh"
        },
        {
          key: "outputCapacity",
          value: 16,
          defaultValue: 16,
          range: "> 1",
          description: "Вместимость выходных предметов.",
          status: "base"
        },
      ],
    },
    {
      id: "brass-sifter",
      title: '["Brass Sifter"]',
      subtitle: "# Brass Sifter",
      defaultOpen: true,
      entries: [
        {
          key: "outputCapacity",
          value: 3,
          defaultValue: 8,
          range: "> 1",
          description: "Количество предметов, обрабатываемых за цикл.",
          status: "fresh"
        },
      ],
    },
    {
      id: "meshes",
      title: "[Meshes]",
      subtitle: "# Meshes",
      defaultOpen: true,
      entries: [
        {
          key: "useMeshDurabilityWithSifter",
          value: false,
          defaultValue: false,
          description: "Тратить прочность сетки при просеивании через сито.",
          status: "base"
        },
        {
          key: "useMeshDurabilityWithHand",
          value: true,
          defaultValue: true,
          description: "Тратить прочность сетки при ручном просеивании.",
          status: "base"
        },
      ],
      children: [
        {
          id: "stress-values-v1",
          title: "[stressValues.v1]",
          subtitle: "# Stress values",
          defaultOpen: true,
          children: [
            {
              id: "stress-values-v1-impact",
              title: "[stressValues.v1.impact]",
              subtitle:
                "# [in Stress Units] Individual stress impact (doubles per speed step)",
              defaultOpen: true,
              entries: [
                {
                  key: "sifter",
                  value: 64.0,
                  defaultValue: 4.0,
                  range: "> 1",
                  status: "fresh"
                },
                {
                  key: "brass_sifter",
                  value: 128.0,
                  defaultValue: 16.0,
                  range: "> 1",
                  status: "fresh"
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
