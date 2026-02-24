
import { Car } from './types';

export const MOCK_CARS: Car[] = [
  {
    id: '1',
    make: 'Porsche',
    model: 'Taycan Turbo S',
    year: 2024,
    price: 185000,
    mileage: 1200,
    fuelType: 'Electric',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    exteriorColor: 'Frozen Blue Metallic',
    interiorColor: 'Black/Chalk Leather',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200',
    features: ['Panoramic Roof', 'Performance Battery Plus', 'Burmester Sound System', 'Adaptive Cruise Control'],
    description: 'The Porsche Taycan Turbo S is the pinnacle of electric performance. Combining legendary Porsche handling with cutting-edge EV technology.',
    marketTrend: [
      { year: 2021, value: 175000 },
      { year: 2022, value: 180000 },
      { year: 2023, value: 182000 },
      { year: 2024, value: 185000 },
    ]
  },
  {
    id: '2',
    make: 'Tesla',
    model: 'Model S Plaid',
    year: 2023,
    price: 89900,
    mileage: 5000,
    fuelType: 'Electric',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    exteriorColor: 'Deep Blue Metallic',
    interiorColor: 'White',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=1200',
    features: ['Autopilot', 'Full Self-Driving', 'Tri-Motor AWD', 'Yoke Steering'],
    description: 'Ultra-high performance meets maximum utility. The Model S Plaid offers the quickest acceleration of any car in production.',
    marketTrend: [
      { year: 2021, value: 120000 },
      { year: 2022, value: 105000 },
      { year: 2023, value: 89900 },
    ]
  },
  {
    id: '3',
    make: 'BMW',
    model: 'M4 Competition',
    year: 2024,
    price: 82500,
    mileage: 500,
    fuelType: 'Gasoline',
    transmission: 'Automatic',
    bodyType: 'Coupe',
    exteriorColor: 'Isle of Man Green',
    interiorColor: 'Kyalami Orange',
    image: 'https://images.unsplash.com/photo-1603584173870-7f3ca976483a?auto=format&fit=crop&q=80&w=1200',
    features: ['Carbon Bucket Seats', 'M Performance Exhaust', 'Shadowline Trim', 'Parking Assistance'],
    description: 'A masterpiece of precision. The BMW M4 Competition blends daily drivability with track-focused dynamics.',
    marketTrend: [
      { year: 2022, value: 78000 },
      { year: 2023, value: 80000 },
      { year: 2024, value: 82500 },
    ]
  },
  {
    id: '4',
    make: 'Land Rover',
    model: 'Defender 110 V8',
    year: 2024,
    price: 111500,
    mileage: 2500,
    fuelType: 'Gasoline',
    transmission: 'Automatic',
    bodyType: 'SUV',
    exteriorColor: 'Santorini Black',
    interiorColor: 'Ebony Windsor Leather',
    image: 'https://images.unsplash.com/photo-1616455579100-2ceaa4eb2d37?auto=format&fit=crop&q=80&w=1200',
    features: ['Cold Climate Pack', 'Advanced Off-Road Pack', 'Matrix LED Headlights', 'Meridian Sound'],
    description: 'The unstoppable Defender 110. Now with a supercharged V8 engine for ultimate capability and presence.',
    marketTrend: [
      { year: 2022, value: 95000 },
      { year: 2023, value: 102000 },
      { year: 2024, value: 111500 },
    ]
  },
  {
    id: '5',
    make: 'Audi',
    model: 'RS6 Avant',
    year: 2024,
    price: 125900,
    mileage: 1500,
    fuelType: 'Gasoline',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    exteriorColor: 'Nardo Gray',
    interiorColor: 'RS Design Package Blue',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=1200',
    features: ['Carbon Ceramic Brakes', 'Quattro AWD', 'Bang & Olufsen 3D Sound', 'Night Vision Assistant'],
    description: 'Practicality meets supercar performance. The RS6 Avant is the ultimate daily driver for the enthusiast.',
    marketTrend: [
      { year: 2022, value: 115000 },
      { year: 2023, value: 120000 },
      { year: 2024, value: 125900 },
    ]
  },
  {
    id: '6',
    make: 'Rivian',
    model: 'R1S',
    year: 2023,
    price: 92000,
    mileage: 8000,
    fuelType: 'Electric',
    transmission: 'Automatic',
    bodyType: 'SUV',
    exteriorColor: 'Launch Green',
    interiorColor: 'Black Mountain',
    image: 'https://images.unsplash.com/photo-1669023414166-a4cc7c0fe1f5?auto=format&fit=crop&q=80&w=1200',
    features: ['Quad-Motor AWD', 'Large Battery Pack', 'Adventure Package', 'Camp Speaker'],
    description: 'Electric adventure redefined. The Rivian R1S offers incredible performance on-road and unmatched capability off-road.',
    marketTrend: [
      { year: 2022, value: 110000 },
      { year: 2023, value: 92000 },
    ]
  }
];

export const MAKES = ['Porsche', 'Tesla', 'BMW', 'Land Rover', 'Audi', 'Rivian', 'Mercedes-Benz', 'Toyota', 'Honda', 'Ford'];
export const BODY_TYPES = ['Sedan', 'SUV', 'Coupe', 'Truck', 'Convertible'];
