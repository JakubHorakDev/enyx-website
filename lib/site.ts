/**
 * Jediné miesto, kde sa mení obsah závislý od reality appky/storov.
 * Ak sú `appStore` / `playStore` prázdne, web sám prepne CTA na "coming soon"
 * a store tlačidlá sa vykreslia ako neaktívne — nikde netreba nič ďalšie meniť.
 */
export const STORE = {
  /** napr. "https://apps.apple.com/app/enyx/id0000000000" */
  appStore: "",
  /** napr. "https://play.google.com/store/apps/details?id=com.jakubhorak.enyx" */
  playStore: "",
} as const;

export const isLive = Boolean(STORE.appStore || STORE.playStore);

export const CONTACT_EMAIL = "app.enyx@gmail.com";

export const LEGAL = {
  privacy: "https://enyx.store/privacy",
  terms: "https://enyx.store/terms",
  /** Dátum poslednej zmeny PP aj ToS — meniť pri každom zásahu do textu. */
  updated: "August 21, 2026",
} as const;

/**
 * Identifikácia prevádzkovateľa. Slovenský/EÚ obchodník musí na webe uvádzať
 * IČO, sídlo a zápis v obchodnom registri — bez nich sú PP aj ToS neúplné.
 * TODO(Jakub): doplniť skutočné údaje z výpisu z OR.
 */
export const COMPANY = {
  name: "H-G, s.r.o.",
  /** napr. "Ulica 1, 010 01 Žilina, Slovakia" */
  address: "",
  /** IČO */
  regNo: "",
  /** napr. "Commercial Register of the District Court Žilina, Section: Sro, Insert No: 00000/L" */
  register: "",
  /** IČ DPH / VAT ID, ak je platiteľom */
  vatId: "",
} as const;

export type Plan = {
  id: string;
  name: string;
  price: string;
  per: string;
  note: string;
  badge?: string;
};

/** Ceny z App Store Connect / Play Console (EÚ, s DPH). Menia sa podľa krajiny. */
export const PRICING: {
  trialDays: number;
  plans: Plan[];
  disclaimer: string;
} = {
  trialDays: 30,
  plans: [
    { id: "monthly", name: "Monthly", price: "€2.99", per: "/ month", note: "Cancel anytime." },
    {
      id: "yearly",
      name: "Yearly",
      price: "€29.99",
      per: "/ year",
      note: "Two months on the house.",
      badge: "Most popular",
    },
    { id: "lifetime", name: "Lifetime", price: "€99.99", per: "one-time", note: "Pay once, keep it." },
  ],
  /** Povinná poznámka — ceny sa reálne líšia podľa krajiny/DPH. */
  disclaimer:
    "Prices shown in EUR and may differ by country, local taxes and store. Your store shows the final price before you confirm.",
};

/** Svalové skupiny presne ako v ENYX `store/muscleGroups.ts`. */
export const MUSCLE_GROUPS = [
  { id: "chest", label: "Chest", color: "#ff6b6b", count: 84 },
  { id: "back", label: "Back", color: "#4b8bff", count: 122 },
  { id: "shoulders", label: "Shoulders", color: "#ff9f43", count: 127 },
  { id: "biceps", label: "Biceps", color: "#a55eea", count: 78 },
  { id: "triceps", label: "Triceps", color: "#ffd32a", count: 71 },
  { id: "legs", label: "Legs", color: "#26de81", count: 276 },
  { id: "glutes", label: "Glutes", color: "#fd79a8", count: 22 },
  { id: "abs", label: "Abs", color: "#f0f0f0", count: 93 },
] as const;

/** Cviky v Exercise Bank (free-exercise-db, namapované do skupín vyššie). */
export const LIBRARY_COUNT = 873;

/**
 * Reálne recenzie. Prázdne pole = sekcia sa vykreslí ako fakty o appke,
 * nie ako vymyslené citáty. Keď prídu recenzie od testerov/zo storov,
 * stačí ich sem doplniť a sekcia sa prepne sama.
 */
export const REVIEWS: { quote: string; name: string; context: string; date: string }[] = [];
