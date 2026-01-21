export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  isNew?: boolean;
  isSale?: boolean;
  brand: string;
  partNumber: string;
}

export const categories = [
  { id: "all", name: "All Parts", icon: "🔧" },
  { id: "engine", name: "Engine Parts", icon: "⚙️" },
  { id: "brakes", name: "Brake System", icon: "🛑" },
  { id: "suspension", name: "Suspension", icon: "🔩" },
  { id: "electrical", name: "Electrical", icon: "⚡" },
  { id: "body", name: "Body Parts", icon: "🚗" },
  { id: "interior", name: "Interior", icon: "💺" },
  { id: "exhaust", name: "Exhaust", icon: "💨" },
  { id: "cooling", name: "Cooling System", icon: "❄️" },
  { id: "transmission", name: "Transmission", icon: "🔄" },
  { id: "filters", name: "Filters", icon: "🧹" },
  { id: "lighting", name: "Lighting", icon: "💡" },
];

const brands = ["Bosch", "Denso", "NGK", "Mahle", "Mann", "Valeo", "Brembo", "KYB", "Monroe", "Sachs", "Continental", "Gates", "Delphi", "ACDelco", "Motorcraft"];

const generatePartNumber = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const productTemplates = [
  // Engine Parts (20 items)
  { name: "Engine Oil Filter", category: "engine", basePrice: 299 },
  { name: "Air Filter Premium", category: "engine", basePrice: 599 },
  { name: "Spark Plug Set (4pc)", category: "engine", basePrice: 899 },
  { name: "Timing Belt Kit", category: "engine", basePrice: 2499 },
  { name: "Engine Mount Front", category: "engine", basePrice: 1899 },
  { name: "Camshaft Position Sensor", category: "engine", basePrice: 1299 },
  { name: "Crankshaft Seal", category: "engine", basePrice: 399 },
  { name: "Valve Cover Gasket", category: "engine", basePrice: 699 },
  { name: "Piston Ring Set", category: "engine", basePrice: 3499 },
  { name: "Engine Bearing Kit", category: "engine", basePrice: 4299 },
  { name: "Cylinder Head Gasket", category: "engine", basePrice: 1899 },
  { name: "Intake Manifold Gasket", category: "engine", basePrice: 899 },
  { name: "Exhaust Manifold Gasket", category: "engine", basePrice: 699 },
  { name: "Thermostat Housing", category: "engine", basePrice: 1199 },
  { name: "Oil Pan Gasket", category: "engine", basePrice: 599 },
  { name: "Engine Coolant Sensor", category: "engine", basePrice: 449 },
  { name: "Knock Sensor", category: "engine", basePrice: 899 },
  { name: "Mass Air Flow Sensor", category: "engine", basePrice: 2899 },
  { name: "Throttle Body Assembly", category: "engine", basePrice: 4599 },
  { name: "Fuel Injector Set", category: "engine", basePrice: 5999 },

  // Brake System (15 items)
  { name: "Front Brake Pads Set", category: "brakes", basePrice: 1499 },
  { name: "Rear Brake Pads Set", category: "brakes", basePrice: 1299 },
  { name: "Brake Disc Front", category: "brakes", basePrice: 2499 },
  { name: "Brake Disc Rear", category: "brakes", basePrice: 2199 },
  { name: "Brake Caliper Front", category: "brakes", basePrice: 3999 },
  { name: "Brake Master Cylinder", category: "brakes", basePrice: 2899 },
  { name: "Brake Fluid DOT 4", category: "brakes", basePrice: 399 },
  { name: "ABS Sensor Front", category: "brakes", basePrice: 1199 },
  { name: "ABS Sensor Rear", category: "brakes", basePrice: 999 },
  { name: "Brake Hose Front", category: "brakes", basePrice: 599 },
  { name: "Brake Drum Rear", category: "brakes", basePrice: 1899 },
  { name: "Brake Shoe Set", category: "brakes", basePrice: 899 },
  { name: "Handbrake Cable", category: "brakes", basePrice: 699 },
  { name: "Brake Booster", category: "brakes", basePrice: 5499 },
  { name: "Wheel Cylinder", category: "brakes", basePrice: 799 },

  // Suspension (12 items)
  { name: "Front Shock Absorber", category: "suspension", basePrice: 2999 },
  { name: "Rear Shock Absorber", category: "suspension", basePrice: 2499 },
  { name: "Front Strut Mount", category: "suspension", basePrice: 899 },
  { name: "Control Arm Front", category: "suspension", basePrice: 3499 },
  { name: "Ball Joint Lower", category: "suspension", basePrice: 799 },
  { name: "Tie Rod End", category: "suspension", basePrice: 599 },
  { name: "Stabilizer Link", category: "suspension", basePrice: 499 },
  { name: "Coil Spring Front", category: "suspension", basePrice: 1899 },
  { name: "Coil Spring Rear", category: "suspension", basePrice: 1699 },
  { name: "Steering Rack", category: "suspension", basePrice: 8999 },
  { name: "Power Steering Pump", category: "suspension", basePrice: 4999 },
  { name: "Wheel Bearing Hub", category: "suspension", basePrice: 2499 },

  // Electrical (15 items)
  { name: "Car Battery 60Ah", category: "electrical", basePrice: 5999 },
  { name: "Alternator Assembly", category: "electrical", basePrice: 6499 },
  { name: "Starter Motor", category: "electrical", basePrice: 5499 },
  { name: "Ignition Coil Pack", category: "electrical", basePrice: 2299 },
  { name: "Fuel Pump Assembly", category: "electrical", basePrice: 4999 },
  { name: "Window Regulator Front", category: "electrical", basePrice: 1899 },
  { name: "Wiper Motor Front", category: "electrical", basePrice: 2499 },
  { name: "Blower Motor", category: "electrical", basePrice: 1999 },
  { name: "Central Locking Motor", category: "electrical", basePrice: 899 },
  { name: "Horn Assembly", category: "electrical", basePrice: 499 },
  { name: "Fuse Box Complete", category: "electrical", basePrice: 2999 },
  { name: "Relay Set (5pc)", category: "electrical", basePrice: 399 },
  { name: "Oxygen Sensor", category: "electrical", basePrice: 1799 },
  { name: "Speed Sensor", category: "electrical", basePrice: 899 },
  { name: "Reverse Camera", category: "electrical", basePrice: 1499 },

  // Body Parts (12 items)
  { name: "Front Bumper Cover", category: "body", basePrice: 7999 },
  { name: "Rear Bumper Cover", category: "body", basePrice: 6999 },
  { name: "Hood Panel", category: "body", basePrice: 12999 },
  { name: "Front Fender Left", category: "body", basePrice: 4999 },
  { name: "Front Fender Right", category: "body", basePrice: 4999 },
  { name: "Side Mirror Left", category: "body", basePrice: 2999 },
  { name: "Side Mirror Right", category: "body", basePrice: 2999 },
  { name: "Door Handle Outer", category: "body", basePrice: 599 },
  { name: "Grille Assembly", category: "body", basePrice: 3499 },
  { name: "Trunk Lid", category: "body", basePrice: 8999 },
  { name: "Roof Panel", category: "body", basePrice: 15999 },
  { name: "Quarter Panel Rear", category: "body", basePrice: 6999 },

  // Interior (10 items)
  { name: "Floor Mats Premium Set", category: "interior", basePrice: 1999 },
  { name: "Seat Cover Set Complete", category: "interior", basePrice: 4999 },
  { name: "Steering Wheel Cover", category: "interior", basePrice: 599 },
  { name: "Dashboard Cover", category: "interior", basePrice: 1499 },
  { name: "Gear Knob Premium", category: "interior", basePrice: 899 },
  { name: "Pedal Pad Set", category: "interior", basePrice: 399 },
  { name: "Sun Visor Left", category: "interior", basePrice: 799 },
  { name: "Interior Door Handle", category: "interior", basePrice: 449 },
  { name: "Armrest Console", category: "interior", basePrice: 1699 },
  { name: "Rear View Mirror", category: "interior", basePrice: 999 },

  // Exhaust (8 items)
  { name: "Exhaust Muffler", category: "exhaust", basePrice: 3999 },
  { name: "Catalytic Converter", category: "exhaust", basePrice: 8999 },
  { name: "Exhaust Pipe Front", category: "exhaust", basePrice: 2499 },
  { name: "Exhaust Pipe Rear", category: "exhaust", basePrice: 2299 },
  { name: "Exhaust Clamp Set", category: "exhaust", basePrice: 299 },
  { name: "Exhaust Gasket Set", category: "exhaust", basePrice: 399 },
  { name: "Exhaust Hanger Mount", category: "exhaust", basePrice: 199 },
  { name: "Flex Pipe Section", category: "exhaust", basePrice: 1499 },

  // Cooling System (10 items)
  { name: "Radiator Assembly", category: "cooling", basePrice: 5999 },
  { name: "Water Pump", category: "cooling", basePrice: 2499 },
  { name: "Thermostat", category: "cooling", basePrice: 599 },
  { name: "Radiator Fan", category: "cooling", basePrice: 2999 },
  { name: "Coolant Reservoir", category: "cooling", basePrice: 899 },
  { name: "Radiator Hose Upper", category: "cooling", basePrice: 499 },
  { name: "Radiator Hose Lower", category: "cooling", basePrice: 549 },
  { name: "Heater Core", category: "cooling", basePrice: 3499 },
  { name: "AC Condenser", category: "cooling", basePrice: 4999 },
  { name: "AC Compressor", category: "cooling", basePrice: 7999 },

  // Transmission (8 items)
  { name: "Clutch Kit Complete", category: "transmission", basePrice: 6999 },
  { name: "Flywheel Assembly", category: "transmission", basePrice: 5499 },
  { name: "Clutch Release Bearing", category: "transmission", basePrice: 999 },
  { name: "Gear Shift Cable", category: "transmission", basePrice: 1299 },
  { name: "Transmission Mount", category: "transmission", basePrice: 1499 },
  { name: "CV Axle Shaft Left", category: "transmission", basePrice: 3999 },
  { name: "CV Axle Shaft Right", category: "transmission", basePrice: 3999 },
  { name: "Differential Seal", category: "transmission", basePrice: 599 },

  // Filters (8 items)
  { name: "Cabin Air Filter", category: "filters", basePrice: 499 },
  { name: "Fuel Filter", category: "filters", basePrice: 699 },
  { name: "Transmission Filter", category: "filters", basePrice: 899 },
  { name: "Power Steering Filter", category: "filters", basePrice: 399 },
  { name: "Oil Filter Premium", category: "filters", basePrice: 349 },
  { name: "Air Filter Sport", category: "filters", basePrice: 1299 },
  { name: "Diesel Filter", category: "filters", basePrice: 799 },
  { name: "Hydraulic Filter", category: "filters", basePrice: 599 },

  // Lighting (10 items)
  { name: "Headlight Assembly Left", category: "lighting", basePrice: 5999 },
  { name: "Headlight Assembly Right", category: "lighting", basePrice: 5999 },
  { name: "Tail Light Left", category: "lighting", basePrice: 2999 },
  { name: "Tail Light Right", category: "lighting", basePrice: 2999 },
  { name: "Fog Light Set", category: "lighting", basePrice: 1999 },
  { name: "LED Headlight Bulb H4", category: "lighting", basePrice: 1499 },
  { name: "LED Headlight Bulb H7", category: "lighting", basePrice: 1399 },
  { name: "Interior LED Kit", category: "lighting", basePrice: 899 },
  { name: "Third Brake Light", category: "lighting", basePrice: 799 },
  { name: "Side Marker Light", category: "lighting", basePrice: 399 },
];

export const products: Product[] = productTemplates.map((template, index) => {
  const hasDiscount = Math.random() > 0.7;
  const isNew = Math.random() > 0.85;
  const discount = hasDiscount ? Math.floor(Math.random() * 30) + 10 : 0;
  const originalPrice = hasDiscount ? Math.round(template.basePrice * (1 + discount / 100)) : undefined;

  return {
    id: index + 1,
    name: template.name,
    category: template.category,
    price: template.basePrice,
    originalPrice,
    image: `/placeholder.svg`,
    rating: Math.round((3.5 + Math.random() * 1.5) * 10) / 10,
    reviews: Math.floor(Math.random() * 500) + 10,
    inStock: Math.random() > 0.1,
    isNew,
    isSale: hasDiscount,
    brand: brands[Math.floor(Math.random() * brands.length)],
    partNumber: generatePartNumber(),
  };
});

export const featuredProducts = products.filter(p => p.isSale || p.isNew).slice(0, 8);
export const bestSellers = products.sort((a, b) => b.reviews - a.reviews).slice(0, 8);
