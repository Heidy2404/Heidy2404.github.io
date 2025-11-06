export const products = [
  {
    id: "int-premium",
    name: "Interior Premium",
    tags: ["interior", "mate"],
    price: 1200,
    short: "Excelente cobertura y acabado mate.",
    images: ["/src/assets/Interior.jpg"], // o CDN si prefieres
    description:
      "Pintura premium para interiores con baja emisión de VOC, gran lavabilidad y alta adherencia.",
    features: [
      "Rendimiento 35–40 m²/galón (según superficie)",
      "Secado al tacto 30–45 min",
      "Repintado 2–3 h",
      "Fácil limpieza y bajo olor",
    ],
  },
  {
    id: "ext-duramax",
    name: "Exterior DuraMax",
    tags: ["exterior", "satinado"],
    price: 1600,
    short: "Alta durabilidad a la intemperie.",
    images: ["/src/assets/exterior.jpg"],
    description:
      "Resistente a la intemperie y rayos UV, protege fachadas y muros en climas exigentes.",
    features: [
      "Aditivos anti-hongos y anti-algas",
      "Excelente retención de color",
      "Resistencia a rayos UV y lluvia",
    ],
  },
  {
    id: "uni-imprimacion",
    name: "Universal Imprimación",
    tags: ["base", "sellador"],
    short: "Mejora la adherencia y uniforma la absorción.",
    images: ["/src/assets/publicidad.jpg"],
    description:
      "Imprimación acrílica universal para interior/exterior. Sella, estabiliza y optimiza el acabado final.",
    features: [
      "Reduce el consumo de pintura de acabado",
      "Secado rápido",
      "Apta para muros y cielos rasos",
    ],
  },
];
