// NusaStat data — headline national statistics for Indonesia.
// Every figure names its source and year. Values are the published headline
// figures (rounded for display); the full series below carry the same sources.
// Sources: BPS (Statistics Indonesia), World Bank, Ministry of Health.

export const META = {
  country: "Indonesia",
  updated: "12 December 2024",
  currency: "Indonesian rupiah (IDR)",
  populationSource: "BPS, Population Projection 2020–2045",
  gdpSource: "BPS, National Accounts 2024",
  labourSource: "BPS, Sakernas (Labour Force Survey), August 2024",
  povertySource: "BPS, Poverty Profile, September 2024",
  hdiSource: "BPS, Human Development Index 2024",
  healthSource: "BPS / Ministry of Health, 2024"
};

// Headline indicators shown on the overview page.
export const HEADLINES = [
  {
    id: "population",
    label: "Population",
    value: 281.6,
    unit: "million",
    display: "281.6",
    delta: "+1.1% on 2023",
    deltaKind: "up",
    cite: "BPS projection, 2024"
  },
  {
    id: "gdp",
    label: "GDP",
    value: 22138.9,
    unit: "trillion",
    display: "Rp 22,139",
    delta: "+5.03% real growth",
    deltaKind: "up",
    cite: "BPS national accounts, 2024"
  },
  {
    id: "inflation",
    label: "Inflation (Dec, y-on-y)",
    value: 1.57,
    unit: "%",
    display: "1.57",
    delta: "−1.04 pts on 2023",
    deltaKind: "down",
    cite: "BPS consumer prices, Dec 2024"
  },
  {
    id: "poverty",
    label: "Poverty rate",
    value: 8.57,
    unit: "%",
    display: "8.57",
    delta: "−0.79 pts on 2023",
    deltaKind: "down",
    cite: "BPS, September 2024"
  }
];

// Annual series, 2015–2024. Sources: BPS.
export const SERIES = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  populationMillion: [255.5, 258.5, 261.4, 264.2, 266.9, 270.2, 272.7, 275.8, 278.7, 281.6],
  gdpGrowthPct: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
  inflationPct: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  unemploymentPct: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.45, 4.91],
  povertyPct: [11.22, 10.86, 10.64, 9.82, 9.22, 9.78, 9.71, 9.57, 9.36, 8.57],
  hdi: [69.55, 70.18, 70.81, 71.39, 71.92, 71.94, 72.29, 73.77, 74.39, 75.02]
};

// Age structure, 2024 (% of population). Source: BPS population projection.
export const AGE_GROUPS = [
  { group: "0–14 years", share: 24.4 },
  { group: "15–24 years", share: 16.9 },
  { group: "25–54 years", share: 41.5 },
  { group: "55–64 years", share: 10.3 },
  { group: "65+ years", share: 6.9 }
];

// GDP by sector, 2024 (% of GDP). Source: BPS national accounts.
export const SECTORS_2024 = [
  { sector: "Manufacturing", share: 18.9 },
  { sector: "Wholesale & retail trade", share: 13.0 },
  { sector: "Agriculture, forestry & fishing", share: 12.5 },
  { sector: "Mining & quarrying", share: 9.8 },
  { sector: "Construction", share: 9.4 },
  { sector: "Transport & storage", share: 6.5 },
  { sector: "Information & communication", share: 5.5 },
  { sector: "Financial services", share: 4.2 },
  { sector: "Real estate", share: 2.9 },
  { sector: "Other services", share: 17.3 }
];

// People: health and education indicators. Sources: BPS / Ministry of Health.
export const PEOPLE = [
  { label: "Human Development Index", value: "75.02", note: "High human development; up 0.63 points on 2023", source: "BPS, 2024" },
  { label: "Life expectancy at birth", value: "74.0 years", note: "Women 76.0 years, men 72.1 years", source: "BPS, 2024" },
  { label: "Adult literacy rate (15+)", value: "96.5%", note: "Up from 96.0% in 2020", source: "BPS, 2023" },
  { label: "Mean years of schooling", value: "8.85 years", note: "Expected years of schooling: 13.2 years", source: "BPS, 2023" },
  { label: "Unemployment rate", value: "4.91%", note: "7.47 million people unemployed, August 2024", source: "BPS Sakernas, Aug 2024" },
  { label: "Stunting prevalence (under-5s)", value: "21.5%", note: "Down from 24.4% in 2021; national target 14% by 2024", source: "Ministry of Health (SSGI), 2023" },
  { label: "Infant mortality rate", value: "16.7 per 1,000", note: "Live births; down from 24.0 in 2015", source: "BPS / Ministry of Health, 2023" },
  { label: "Access to improved sanitation", value: "82.7%", note: "Households with access to proper sanitation", source: "BPS Susenas, 2023" }
];

// Provinces, 2024 mid-year estimates (population in millions, area in km²).
// Source: BPS provincial population estimates 2024; areas from BPS regional statistics.
export const PROVINCES = [
  { name: "West Java", pop: 50.35, area: 35378 },
  { name: "East Java", pop: 41.81, area: 47800 },
  { name: "Central Java", pop: 37.89, area: 32801 },
  { name: "North Sumatra", pop: 15.59, area: 72981 },
  { name: "Banten", pop: 12.43, area: 9663 },
  { name: "Jakarta", pop: 10.56, area: 664 },
  { name: "South Sulawesi", pop: 9.51, area: 46717 },
  { name: "Lampung", pop: 9.42, area: 34624 },
  { name: "South Sumatra", pop: 8.94, area: 91592 },
  { name: "Riau", pop: 6.62, area: 87024 },
  { name: "West Sumatra", pop: 6.04, area: 42013 },
  { name: "West Kalimantan", pop: 5.99, area: 147307 },
  { name: "Central Kalimantan", pop: 2.74, area: 153564 },
  { name: "East Nusa Tenggara", pop: 5.66, area: 48718 },
  { name: "West Nusa Tenggara", pop: 5.60, area: 18572 },
  { name: "Aceh", pop: 5.55, area: 57956 },
  { name: "Bali", pop: 4.36, area: 5780 },
  { name: "South Kalimantan", pop: 4.29, area: 38744 },
  { name: "East Kalimantan", pop: 3.92, area: 129067 },
  { name: "Yogyakarta", pop: 3.76, area: 3133 },
  { name: "Jambi", pop: 3.68, area: 50058 },
  { name: "Central Sulawesi", pop: 3.10, area: 61841 },
  { name: "Southeast Sulawesi", pop: 2.85, area: 38068 },
  { name: "North Sulawesi", pop: 2.74, area: 13892 },
  { name: "Riau Islands", pop: 2.20, area: 8202 },
  { name: "Bengkulu", pop: 2.12, area: 19919 },
  { name: "Maluku", pop: 1.99, area: 46914 },
  { name: "West Sulawesi", pop: 1.58, area: 16787 },
  { name: "Bangka Belitung", pop: 1.52, area: 16424 },
  { name: "Highland Papua", pop: 1.48, area: 51213 },
  { name: "North Maluku", pop: 1.46, area: 31982 },
  { name: "Central Papua", pop: 1.34, area: 66130 },
  { name: "Gorontalo", pop: 1.28, area: 11257 },
  { name: "West Papua", pop: 1.25, area: 60275 },
  { name: "Papua", pop: 1.06, area: 82680 },
  { name: "North Kalimantan", pop: 0.73, area: 72567 },
  { name: "Southwest Papua", pop: 0.61, area: 39167 },
  { name: "South Papua", pop: 0.54, area: 131494 }
];

export function density(province) {
  return Math.round((province.pop * 1e6) / province.area);
}

export function formatMillions(value) {
  return value.toFixed(1) + "m";
}
