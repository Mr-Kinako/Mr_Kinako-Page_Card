// src/pages/mc-configs-page/data/createsifter-server.ts

import type { McConfigFileData } from "../mc-configs.types";

export const createSifterServerConfig: McConfigFileData = {
  id: "createsifter-server",
  fileName: "createsifter-server.toml",
  modName: "Create Sifter",
  summary:
    "Актуальный конфиг Create Sifter: сито, латунное сито, сетки и стресс-нагрузка.",
  blocks: [
    {
      id: "sifter",
      title: "[Sifter]",
      subtitle: "# Sifter",
      defaultOpen: false,
      entries: [
        {
          key: "minimumSpeed",
          value: 1.0,
          defaultValue: 1.0,
          range: "1.0 ~ 3.4028234663852886E38",
          description: "Минимально требуемая скорость вращения.",
        },
        {
          key: "outputCapacity",
          value: 16,
          defaultValue: 16,
          range: "> 1",
          description: "Вместимость выходных предметов.",
        },
      ],
    },
    {
      id: "brass-sifter",
      title: '["Brass Sifter"]',
      subtitle: "# Brass Sifter",
      defaultOpen: false,
      entries: [
        {
          key: "outputCapacity",
          value: 8,
          defaultValue: 8,
          range: "> 1",
          description: "Количество предметов, обрабатываемых за цикл.",
        },
      ],
    },
    {
      id: "meshes",
      title: "[Meshes]",
      subtitle: "# Meshes",
      defaultOpen: false,
      entries: [
        {
          key: "useMeshDurabilityWithSifter",
          value: false,
          defaultValue: false,
          description: "Тратить прочность сетки при просеивании через сито.",
        },
        {
          key: "useMeshDurabilityWithHand",
          value: true,
          defaultValue: true,
          description: "Тратить прочность сетки при ручном просеивании.",
        },
      ],
      children: [
        {
          id: "stress-values-v1",
          title: "[stressValues.v1]",
          subtitle: "# Stress values",
          defaultOpen: false,
          children: [
            {
              id: "stress-values-v1-impact",
              title: "[stressValues.v1.impact]",
              subtitle:
                "# [in Stress Units] Individual stress impact (doubles per speed step)",
              defaultOpen: false,
              entries: [
                { key: "sifter", value: 4.0 },
                { key: "brass_sifter", value: 16.0 },
              ],
            },
          ],
        },
      ],
    },
  ],
};
