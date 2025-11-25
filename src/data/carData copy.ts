export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  type: string;
  condition: string;
  transmission: string;
  fuelType: string;
  color: string;
  image: string;
  featured?: boolean;
  description?: string;
  features?: string[];
  specifications?: {
    engine: string;
    horsepower: string;
    torque: string;
    acceleration: string;
    topSpeed: string;
    fuelEconomy: string;
    drivetrain: string;
    seating: string;
  };
}

export const carMakes = [
  { value: "toyota", label: "Toyota" },
  { value: "honda", label: "Honda" },
  { value: "ford", label: "Ford" },
  { value: "chevrolet", label: "Chevrolet" },
  { value: "bmw", label: "BMW" },
  { value: "mercedes", label: "Mercedes-Benz" },
  { value: "audi", label: "Audi" },
  { value: "nissan", label: "Nissan" },
];

export const carModels: Record<string, { value: string; label: string }[]> = {
  toyota: [
    { value: "camry", label: "Camry" },
    { value: "corolla", label: "Corolla" },
    { value: "rav4", label: "RAV4" },
    { value: "highlander", label: "Highlander" },
  ],
  honda: [
    { value: "civic", label: "Civic" },
    { value: "accord", label: "Accord" },
    { value: "crv", label: "CR-V" },
    { value: "pilot", label: "Pilot" },
  ],
  ford: [
    { value: "f150", label: "F-150" },
    { value: "mustang", label: "Mustang" },
    { value: "explorer", label: "Explorer" },
    { value: "escape", label: "Escape" },
  ],
  chevrolet: [
    { value: "silverado", label: "Silverado" },
    { value: "equinox", label: "Equinox" },
    { value: "tahoe", label: "Tahoe" },
    { value: "camaro", label: "Camaro" },
  ],
  bmw: [
    { value: "3series", label: "3 Series" },
    { value: "5series", label: "5 Series" },
    { value: "x3", label: "X3" },
    { value: "x5", label: "X5" },
  ],
  mercedes: [
    { value: "cclass", label: "C-Class" },
    { value: "eclass", label: "E-Class" },
    { value: "gle", label: "GLE" },
    { value: "glc", label: "GLC" },
  ],
  audi: [
    { value: "a4", label: "A4" },
    { value: "a6", label: "A6" },
    { value: "q5", label: "Q5" },
    { value: "q7", label: "Q7" },
  ],
  nissan: [
    { value: "altima", label: "Altima" },
    { value: "rogue", label: "Rogue" },
    { value: "pathfinder", label: "Pathfinder" },
    { value: "maxima", label: "Maxima" },
  ],
};

export const sampleCars: Car[] = [
  {
    id: "1",
    make: "Toyota",
    model: "Camry",
    year: 2023,
    price: 28500,
    mileage: 15200,
    type: "Sedan",
    condition: "new",
    transmission: "Automatic",
    fuelType: "Hybrid",
    color: "Silver",
    image: "/car-1.jpg",
    featured: true,
    description:
      "Experience the perfect blend of efficiency and performance with this stunning 2023 Toyota Camry Hybrid.",
    features: [
      "Adaptive Cruise Control",
      "Lane Departure Warning",
      "Apple CarPlay",
      "Leather Seats",
      "Sunroof",
    ],
    specifications: {
      engine: "2.5L 4-Cylinder Hybrid",
      horsepower: "208 hp",
      torque: "163 lb-ft",
      acceleration: "0-60 mph in 7.6s",
      topSpeed: "115 mph",
      fuelEconomy: "51 mpg city / 53 mpg highway",
      drivetrain: "Front-Wheel Drive",
      seating: "5 passengers",
    },
  },
  {
    id: "2",
    make: "BMW",
    model: "X5",
    year: 2024,
    price: 65900,
    mileage: 8500,
    type: "SUV",
    condition: "used",
    transmission: "Automatic",
    fuelType: "Petrol",
    color: "Deep Blue",
    image: "/car-2.jpg",
    featured: true,
    description:
      "Luxury and performance meet in this magnificent 2024 BMW X5. Every drive is an experience.",
    features: [
      "Panoramic Sunroof",
      "Harman Kardon Sound",
      "Adaptive Suspension",
      "Heated Seats",
      "360° Camera",
    ],
    specifications: {
      engine: "3.0L Inline-6 Turbo",
      horsepower: "335 hp",
      torque: "331 lb-ft",
      acceleration: "0-60 mph in 5.3s",
      topSpeed: "155 mph",
      fuelEconomy: "21 mpg city / 26 mpg highway",
      drivetrain: "All-Wheel Drive",
      seating: "7 passengers",
    },
  },
  {
    id: "3",
    make: "Ford",
    model: "Mustang",
    year: 2023,
    price: 42300,
    mileage: 12000,
    type: "Sports Car",
    condition: "new",
    transmission: "Manual",
    fuelType: "Petrol",
    color: "Race Red",
    image: "/car-3.jpg",
    featured: true,
    description:
      "Feel the raw power and iconic American muscle with this thrilling 2023 Ford Mustang GT.",
    features: [
      "Performance Package",
      "Track Apps",
      "Premium Audio",
      "Sport Seats",
      "Digital Instrument Cluster",
    ],
    specifications: {
      engine: "5.0L V8",
      horsepower: "450 hp",
      torque: "410 lb-ft",
      acceleration: "0-60 mph in 4.3s",
      topSpeed: "180 mph",
      fuelEconomy: "15 mpg city / 24 mpg highway",
      drivetrain: "Rear-Wheel Drive",
      seating: "4 passengers",
    },
  },
];

// Generate more cars for the listing page
export const allCars: Car[] = [
  ...sampleCars,
  // Add more cars here for pagination demo
];
