/**
 * Dilan's undergraduate research. Source of truth: the poster he and Cian presented at
 * UTampa's Fall 2026 Undergraduate Research Forum (photo in public/research). An earlier
 * "research dossier" described a WESAD study; the poster supersedes it. The poster used
 * Cian's dataset; Dilan wants the page to cover the poster only and credit him as co-author.
 * Page text describes findings in words; the poster PDF (with scores) is published on his OK (2026-12-07).
 */

export const STRESS_RESEARCH = {
  slug: "stress-detection",
  path: "/research/stress-detection",
  title: "Decoding stress: predicting mental states from wearable sensor data using machine learning",
  shortTitle: "Decoding stress from wearable sensor data",
  description:
    "Undergraduate machine learning research at the University of Tampa by Cian McLaughlin and Dilan Kochhar, advised by Dr. Binod Rimal. We tested whether Logistic Regression, Random Forest and XGBoost can tell stress from rest in people they have never seen, using Empatica E4 wristband signals.",
  term: "Fall 2026",
  event: "Fall 2026 Undergraduate Research Forum",
  school: { name: "University of Tampa", url: "https://www.ut.edu" },
  authors: [
    { name: "Cian McLaughlin", role: "Co-author" },
    { name: "Dilan Kochhar", role: "Co-author" },
    { name: "Dr. Binod Rimal", role: "Faculty advisor" },
  ],
  photo: {
    src: "/research/stress-poster-2026.jpg",
    alt: "Dilan Kochhar and Cian McLaughlin with their poster at the University of Tampa's Fall 2026 Undergraduate Research Forum.",
    width: 1600,
    height: 900,
  },
  /** The poster as presented. Dilan approved publishing it, scores included (2026-12-07). */
  poster: { pdf: "/research/decoding-stress-poster.pdf", image: "/research/decoding-stress-poster.jpg", width: 1600, height: 1200 },
  dataset: {
    name: "Wearable Device Dataset from Induced Stress and Structured Exercise Sessions",
    url: "https://physionet.org/content/wearable-device-dataset/1.0.1/",
  },
  references: [
    {
      text: "Hongn, A., Bosch, F., Prado, L., & Bonomini, P. (2025). Wearable Device Dataset from Induced Stress and Structured Exercise Sessions (version 1.0.1). PhysioNet.",
      url: "https://doi.org/10.13026/he0v-tf17",
    },
  ],
};
