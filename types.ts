
export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: 'Gasoline' | 'Electric' | 'Hybrid' | 'Diesel';
  transmission: 'Automatic' | 'Manual';
  bodyType: 'SUV' | 'Sedan' | 'Coupe' | 'Truck' | 'Convertible';
  exteriorColor: string;
  interiorColor: string;
  image: string;
  features: string[];
  description: string;
  marketTrend: { year: number; value: number }[];
}

export interface FilterState {
  search: string;
  make: string;
  bodyType: string;
  minPrice: number;
  maxPrice: number;
  minYear: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
