export interface MarketData {
  metro: string;
  medianRent: number;
  rentChangeYoY: number; // percentage
  vacancyRate: number; // percentage
  dealShare: number; // percentage of rentals with move-in deals
  inventoryChange: number; // percentage change year-over-year
  isRenterMarket: boolean;
}

export interface NationalSummary {
  nationalMedianRent: number;
  rentChangeYoY: number;
  vacancyRate: number;
  shareWithDeals: number;
  totalRenterHouseholds: number;
  lastUpdated: string;
}

export const nationalSummary: NationalSummary = {
  nationalMedianRent: 1980,
  rentChangeYoY: -1.0,
  vacancyRate: 6.8,
  shareWithDeals: 40,
  totalRenterHouseholds: 44.1,
  lastUpdated: "2026-06-16T14:30:00Z",
};

export const markets: MarketData[] = [
  {
    metro: "New York, NY",
    medianRent: 2950,
    rentChangeYoY: 1.2,
    vacancyRate: 3.2,
    dealShare: 15,
    inventoryChange: -0.5,
    isRenterMarket: false,
  },
  {
    metro: "Los Angeles, CA",
    medianRent: 2600,
    rentChangeYoY: 0.8,
    vacancyRate: 4.1,
    dealShare: 22,
    inventoryChange: 1.2,
    isRenterMarket: false,
  },
  {
    metro: "Chicago, IL",
    medianRent: 2012,
    rentChangeYoY: -0.5,
    vacancyRate: 5.6,
    dealShare: 35,
    inventoryChange: 3.4,
    isRenterMarket: true,
  },
  {
    metro: "Houston, TX",
    medianRent: 1450,
    rentChangeYoY: -2.1,
    vacancyRate: 8.9,
    dealShare: 48,
    inventoryChange: 7.2,
    isRenterMarket: true,
  },
  {
    metro: "Phoenix, AZ",
    medianRent: 1675,
    rentChangeYoY: -3.4,
    vacancyRate: 9.2,
    dealShare: 55,
    inventoryChange: 10.1,
    isRenterMarket: true,
  },
  {
    metro: "Atlanta, GA",
    medianRent: 1720,
    rentChangeYoY: -1.8,
    vacancyRate: 7.5,
    dealShare: 42,
    inventoryChange: 5.8,
    isRenterMarket: true,
  },
  {
    metro: "Denver, CO",
    medianRent: 1980,
    rentChangeYoY: -0.9,
    vacancyRate: 6.4,
    dealShare: 38,
    inventoryChange: 4.2,
    isRenterMarket: true,
  },
  {
    metro: "Seattle, WA",
    medianRent: 2300,
    rentChangeYoY: -0.2,
    vacancyRate: 5.1,
    dealShare: 28,
    inventoryChange: 2.3,
    isRenterMarket: false,
  },
  {
    metro: "Miami, FL",
    medianRent: 2550,
    rentChangeYoY: 2.5,
    vacancyRate: 3.8,
    dealShare: 18,
    inventoryChange: -1.2,
    isRenterMarket: false,
  },
  {
    metro: "Nashville, TN",
    medianRent: 1680,
    rentChangeYoY: -2.6,
    vacancyRate: 8.0,
    dealShare: 45,
    inventoryChange: 6.5,
    isRenterMarket: true,
  },
];

export const recentArticles = [
  {
    title: "Is it a renter's market? It depends on where you live",
    source: "NPR",
    date: "2026-06-16",
    url: "https://www.npr.org/2026/06/16/nx-s1-5847678/rent-apartment-landlord-construction-boom",
  },
  {
    title: "2025 is a 'renter's market,' housing economist says — here's how to take advantage",
    source: "CNBC",
    date: "2025-01-31",
    url: "https://www.cnbc.com/2025/01/31/2025-is-a-renters-market-heres-how-to-take-advantage.html",
  },
  {
    title: "The rental market is normalizing, but 'normal' still depends on where you live",
    source: "HousingWire",
    date: "2025-11-20",
    url: "https://www.housingwire.com/articles/the-rental-market-is-normalizing-but-normal-still-depends-on-where-you-live",
  },
];

export const timelineEvents = [
  { date: "2020", event: "Pandemic rental crash; rents fall sharply" },
  { date: "2021-2022", event: "Rent surge; double-digit increases in many metros" },
  { date: "2023", event: "Rent growth slows as new supply comes online" },
  { date: "2024", event: "Vacancy rates rise; concessions become common" },
  { date: "2025-2026", event: "Market tilts toward renters in construction boom metros" },
];
// hmm
// nudge
