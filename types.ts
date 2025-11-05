
export interface CurrentPrice {
  pharmacy: string;
  price: number;
  url: string;
}

export interface HistoricalPrice {
  date: string;
  tata1mg: number;
  netmeds: number;
  apollo: number;
}

export interface MedicineData {
  name: string;
  description: string;
  imageUrl: string;
  currentPrices: CurrentPrice[];
  priceHistory: HistoricalPrice[];
}

export enum Pharmacy {
  Tata1mg = 'Tata 1mg',
  Netmeds = 'Netmeds',
  Apollo = 'Apollo Pharmacy',
}
