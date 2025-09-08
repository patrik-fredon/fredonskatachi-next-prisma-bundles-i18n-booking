import { NextResponse } from "next/server";
import { StarterKit } from "@/lib/types";

// Mock data for starter kit
const starterKit: StarterKit = {
  id: "starter-kit",
  name: "Cleaning Starter Kit",
  nameCS: "Startovací sada na úklid",
  price: 29,
  priceCS: 650,
  description: "Essential cleaning supplies kit",
  descriptionCS: "Základní sada čisticích potřeb",
  features: [
    "All-purpose cleaner",
    "Microfiber cloths (pack of 5)",
    "Scrub brush set",
    "Squeegee for windows"
  ],
  featuresCS: [
    "Univerzální čistič",
    "Microfibrózní hadry (balení 5 ks)",
    "Sada ke kartáčování",
    "Stěrka na okna"
  ]
};

export async function GET() {
  return NextResponse.json(starterKit);
}