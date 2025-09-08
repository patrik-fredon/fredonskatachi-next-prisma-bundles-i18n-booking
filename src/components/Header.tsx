"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import CartButton from "@/components/CartButton";
import { useLanguage } from "@/hooks/useLanguage";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-blue-600 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-2" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            CleanPro
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/bundles" className="text-gray-700 hover:text-blue-600 font-medium">
              {language === "cs" ? "Služby" : "Services"}
            </Link>
            <Link href="#" className="text-gray-700 hover:text-blue-600 font-medium">
              {language === "cs" ? "O nás" : "About"}
            </Link>
            <Link href="#" className="text-gray-700 hover:text-blue-600 font-medium">
              {language === "cs" ? "Reference" : "Testimonials"}
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium">
              {language === "cs" ? "Kontakt" : "Contact"}
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {/* Language Switcher */}
            <button 
              onClick={toggleLanguage}
              className="flex items-center text-gray-700 hover:text-blue-600 font-medium px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <span className="mr-2">{language === "en" ? "🇺🇸" : "🇨🇿"}</span>
              <span className="font-medium">{language === "en" ? "EN" : "CS"}</span>
            </button>
            
            <CartButton />
            
            <button className="text-gray-700 hover:text-blue-600 font-medium">
              {language === "cs" ? "Přihlásit se" : "Sign In"}
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300">
              {language === "cs" ? "Začít" : "Get Started"}
            </button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M6 18L18 6M6 6l12 12" 
                />
              ) : (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <Link href="/bundles" className="text-gray-700 hover:text-blue-600 font-medium">
                {language === "cs" ? "Služby" : "Services"}
              </Link>
              <Link href="#" className="text-gray-700 hover:text-blue-600 font-medium">
                {language === "cs" ? "O nás" : "About"}
              </Link>
              <Link href="#" className="text-gray-700 hover:text-blue-600 font-medium">
                {language === "cs" ? "Reference" : "Testimonials"}
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium">
                {language === "cs" ? "Kontakt" : "Contact"}
              </Link>
              
              {/* Mobile Language Switcher */}
              <div className="pt-2 flex items-center justify-between border-t border-gray-200">
                <span className="text-gray-700 font-medium">
                  {language === "cs" ? "Jazyk" : "Language"}
                </span>
                <button 
                  onClick={toggleLanguage}
                  className="flex items-center text-gray-700 hover:text-blue-600 font-medium px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <span className="mr-2">{language === "en" ? "🇺🇸" : "🇨🇿"}</span>
                  <span className="font-medium">{language === "en" ? "EN" : "CS"}</span>
                </button>
              </div>
              
              <div className="pt-4 flex flex-col space-y-3">
                <button className="text-gray-700 hover:text-blue-600 font-medium text-left">
                  {language === "cs" ? "Přihlásit se" : "Sign In"}
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300">
                  {language === "cs" ? "Začít" : "Get Started"}
                </button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}