import { NextResponse } from "next/server";
import { CleaningPackage } from "@/lib/types";

// Mock data for cleaning packages with enhanced fields
const cleaningPackages: CleaningPackage[] = [
  {
    id: 1,
    name: "Basic Clean",
    nameCS: "Základní Úklid",
    price: 89,
    priceCS: 1950,
    originalPrice: 120,
    originalPriceCS: 2600,
    description: "Perfect for regularly maintained homes",
    descriptionCS: "Ideální pro pravidelně udržované domácnosti",
    features: [
      "Dusting and wiping surfaces",
      "Vacuuming and mopping floors",
      "Cleaning bathrooms and kitchen",
      "Trash removal"
    ],
    featuresCS: [
      "Dustování a otírání povrchů",
      "Vysávání a mytí podlah",
      "Čištění koupelen a kuchyně",
      "Odvoz odpadků"
    ],
    popular: false,
    duration: "2-3 hours"
  },
  {
    id: 2,
    name: "Deep Clean",
    nameCS: "Hloubkový Úklid",
    price: 149,
    priceCS: 3290,
    originalPrice: 180,
    originalPriceCS: 3900,
    description: "Thorough cleaning for neglected spaces",
    descriptionCS: "Důkladné čištění pro zanedbané prostory",
    features: [
      "All Basic Clean services",
      "Inside oven/fridge cleaning",
      "Baseboard and window cleaning",
      "Light fixture cleaning",
      "Door and frame cleaning"
    ],
    featuresCS: [
      "Všechny služby Základního úklidu",
      "Čištění uvnitř trouby/chladničky",
      "Čištění podlahových lišt a oken",
      "Čištění svítidel",
      "Čištění dveří a rámu"
    ],
    popular: true,
    duration: "4-5 hours"
  },
  {
    id: 3,
    name: "Move-In/Move-Out",
    nameCS: "Úklid při stěhování",
    price: 199,
    priceCS: 4390,
    originalPrice: 240,
    originalPriceCS: 5200,
    description: "Comprehensive cleaning for transitions",
    descriptionCS: "Komplexní čištění pro přechodné období",
    features: [
      "All Deep Clean services",
      "Cabinet interior cleaning",
      "Appliance exterior cleaning",
      "Wall spot cleaning",
      "Carpet spot cleaning"
    ],
    featuresCS: [
      "Všechny služby Hloubkového úklidu",
      "Čištění interiéru skříní",
      "Čištění spotřebičů zvenčí",
      "Čištění skvrn na stěnách",
      "Čištění skvrn na kobercích"
    ],
    popular: false,
    duration: "5-7 hours"
  },
  {
    id: 4,
    name: "Premium Clean",
    nameCS: "Prémiový Úklid",
    price: 249,
    priceCS: 5490,
    originalPrice: 290,
    originalPriceCS: 6300,
    description: "Luxury cleaning with extras",
    descriptionCS: "Luxusní úklid s doplňky",
    features: [
      "All Move-In/Move-Out services",
      "Furniture polishing",
      "Blind and shutter cleaning",
      "Stain protection application",
      "Essential oil scenting"
    ],
    featuresCS: [
      "Všechny služby Úklidu při stěhování",
      "Leštění nábytku",
      "Čištění žaluzií a okenic",
      "Aplikace ochrany proti skvrnám",
      "Vonné olejky"
    ],
    popular: false,
    duration: "6-8 hours"
  },
  {
    id: 5,
    name: "Office Clean",
    nameCS: "Úklid kanceláře",
    price: 179,
    priceCS: 3950,
    originalPrice: 210,
    originalPriceCS: 4500,
    description: "Professional workspace cleaning",
    descriptionCS: "Profesionální čištění pracovního prostoru",
    features: [
      "All Basic Clean services",
      "Desk and workstation cleaning",
      "Conference room cleaning",
      "Break room deep clean",
      "Recycling sorting"
    ],
    featuresCS: [
      "Všechny služby Základního úklidu",
      "Čištění stolů a pracovních stanic",
      "Čištění konferenčních místností",
      "Hloubkové čištění jídelny",
      "Třídění recyklace"
    ],
    popular: false,
    duration: "3-4 hours"
  }
];

export async function GET() {
  return NextResponse.json(cleaningPackages);
}