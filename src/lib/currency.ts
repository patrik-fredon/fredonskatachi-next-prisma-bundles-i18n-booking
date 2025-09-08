import { Currency } from "@/lib/types";

export const currencies: Record<string, Currency> = {
  USD: {
    code: "USD",
    symbol: "$",
    name: "US Dollar"
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    name: "Euro"
  },
  CZK: {
    code: "CZK",
    symbol: "Kč",
    name: "Czech Koruna"
  }
};

export const formatPrice = (amount: number, currencyCode: string): string => {
  const currency = currencies[currencyCode];
  if (!currency) return `${amount} ${currencyCode}`;

  switch (currencyCode) {
    case "USD":
      return `$${amount.toFixed(2)}`;
    case "EUR":
      return `€${amount.toFixed(2)}`;
    case "CZK":
      return `${amount.toLocaleString("cs-CZ")} Kč`;
    default:
      return `${amount} ${currencyCode}`;
  }
};

export const getCurrencyByLanguage = (language: "en" | "cs"): Currency => {
  return language === "cs" ? currencies.CZK : currencies.USD;
};