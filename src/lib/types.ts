// Types for our cleaning service application

export interface CleaningPackage {
  id: number;
  name: string;
  nameCS: string;
  price: number;
  priceCS: number;
  description: string;
  descriptionCS: string;
  features: string[];
  featuresCS: string[];
  popular: boolean;
  duration: string;
  originalPrice?: number;
  originalPriceCS?: number;
}

export interface StarterKit {
  id: string;
  name: string;
  nameCS: string;
  price: number;
  priceCS: number;
  description: string;
  descriptionCS: string;
  features: string[];
  featuresCS: string[];
}

export interface CompanyQuoteFormData {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  propertyType: string;
  squareFootage: string;
  numberOfEmployees: string;
  specialRequirements: string;
}

export interface CustomService {
  id: number;
  name: string;
  nameCS: string;
  description: string;
  descriptionCS: string;
}

export interface CartItem {
  id: string;
  packageId?: number;
  customServices?: number[];
  packageName: string;
  packageNameCS: string;
  price: number;
  priceCS: number;
  date?: Date;
  starterKit?: boolean;
  quantity: number;
}

export interface Currency {
  code: 'USD' | 'EUR' | 'CZK';
  symbol: string;
  name: string;
}