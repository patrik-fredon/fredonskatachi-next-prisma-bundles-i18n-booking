"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { cs, enUS } from "date-fns/locale";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { CleaningPackage, StarterKit, CartItem } from "@/lib/types";
import { formatPrice, getCurrencyByLanguage } from "@/lib/currency";
import { supabase } from "@/lib/supabaseClient";
import { useLanguage } from "@/hooks/useLanguage";
import { useCart } from "@/context/CartContext";

export default function DefaultBundles() {
  const { language } = useLanguage();
  const { addToCart } = useCart();
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const [starterKitAdded, setStarterKitAdded] = useState(false);
  const [cleaningPackages, setCleaningPackages] = useState<CleaningPackage[]>([]);
  const [starterKit, setStarterKit] = useState<StarterKit | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [currency, setCurrency] = useState(getCurrencyByLanguage("en"));

  useEffect(() => {
    const fetchData = async () => {
      try {
        // In a real app, this would fetch from Supabase
        // const { data: packagesData, error: packagesError } = await supabase
        //   .from('cleaning_packages')
        //   .select('*');
        
        // const { data: starterKitData, error: starterKitError } = await supabase
        //   .from('starter_kits')
        //   .select('*')
        //   .single();
        
        // For now, we'll use the existing API
        const [packagesRes, starterKitRes] = await Promise.all([
          fetch("/api/bundles"),
          fetch("/api/bundles/starter-kit")
        ]);

        const packagesData = await packagesRes.json();
        const starterKitData = await starterKitRes.json();

        setCleaningPackages(packagesData);
        setStarterKit(starterKitData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    setCurrency(getCurrencyByLanguage(language));
  }, [language]);

  const toggleStarterKit = () => {
    setStarterKitAdded(!starterKitAdded);
  };

  const handleAddToCart = (pkg: CleaningPackage) => {
    setSelectedPackage(pkg.id);
    setShowDatePicker(true);
  };

  const confirmDateAndAddToCart = () => {
    if (!selectedDate || !selectedPackage) return;

    const pkg = cleaningPackages.find(p => p.id === selectedPackage);
    if (!pkg) return;

    const cartItem: CartItem = {
      id: `${pkg.id}-${Date.now()}`,
      packageId: pkg.id,
      packageName: pkg.name,
      packageNameCS: pkg.nameCS,
      price: pkg.price,
      priceCS: pkg.priceCS,
      date: selectedDate,
      starterKit: starterKitAdded,
      quantity: 1
    };

    addToCart(cartItem);
    setShowDatePicker(false);
    setSelectedDate(undefined);
    setStarterKitAdded(false);
    
    // Show success message
    const cleaningDate = format(selectedDate, "PPP", { locale: language === "cs" ? cs : enUS });
    alert(`${language === "cs" ? "Balíček přidán do košíku!" : "Package added to cart!"} ${language === "cs" ? "Váš termín úklidu:" : "Your cleaning date:"} ${cleaningDate}`);
  };

  const getName = (item: any) => (language === "cs" ? item.nameCS : item.name);
  const getDescription = (item: any) => (language === "cs" ? item.descriptionCS : item.description);
  const getFeatures = (item: any) => (language === "cs" ? item.featuresCS : item.features);
  const getPrice = (item: any) => (language === "cs" ? item.priceCS : item.price);
  const getOriginalPrice = (item: any) => (language === "cs" ? item.originalPriceCS : item.originalPrice);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Popular Package Banner */}
      <motion.div 
        className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h2 className="text-2xl font-bold mb-2">
          {language === "cs" ? "Nejoblíbenější volba!" : "Most Popular Choice!"}
        </h2>
        <p className="max-w-2xl mx-auto">
          {language === "cs" 
            ? "Vybráno tisíci spokojených zákazníků" 
            : "Chosen by thousands of satisfied customers"}
        </p>
      </motion.div>

      {/* Packages Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {cleaningPackages.map((pkg, index) => (
          <motion.div
            key={pkg.id}
            className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl border-2 ${
              pkg.popular ? "border-blue-500 relative" : "border-transparent"
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            whileHover={{ y: -5 }}
          >
            {pkg.popular && (
              <motion.div 
                className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, delay: 0.3 + 0.1 * index }}
              >
                {language === "cs" ? "POPULÁRNÍ" : "POPULAR"}
              </motion.div>
            )}
            <div className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{getName(pkg)}</h3>
                  <p className="text-gray-600 mt-1">{getDescription(pkg)}</p>
                  {pkg.duration && (
                    <p className="text-sm text-gray-500 mt-2">
                      {language === "cs" ? "Doba trvání:" : "Duration:"} {pkg.duration}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">
                    {formatPrice(getPrice(pkg), currency.code)}
                  </div>
                  {getOriginalPrice(pkg) && (
                    <div className="text-sm text-gray-500 line-through">
                      {formatPrice(getOriginalPrice(pkg)!, currency.code)}
                    </div>
                  )}
                  <div className="text-sm text-gray-500">
                    {language === "cs" ? "za čistotu" : "per clean"}
                  </div>
                </div>
              </div>

              <ul className="mt-6 space-y-2">
                {getFeatures(pkg).map((feature: string, idx: number) => (
                  <motion.li 
                    key={idx} 
                    className="flex items-start"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 * idx }}
                  >
                    <svg
                      className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                onClick={() => handleAddToCart(pkg)}
                className="w-full mt-8 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300 flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {language === "cs" ? "Přidat do košíku" : "Add to Cart"}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Starter Kit Section */}
      {starterKit && (
        <motion.div 
          className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-2/3 mb-6 md:mb-0 md:pr-6">
              <h3 className="text-xl font-bold text-gray-800">{getName(starterKit)}</h3>
              <p className="text-gray-600 mt-2">{getDescription(starterKit)}</p>
              <ul className="mt-4 space-y-2">
                {getFeatures(starterKit).map((feature: string, index: number) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                  >
                    <svg
                      className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="md:w-1/3 w-full">
              <motion.div 
                className="bg-white rounded-xl p-6 shadow-md"
                whileHover={{ y: -5 }}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    +{formatPrice(getPrice(starterKit), currency.code)}
                  </div>
                  <p className="text-gray-600 text-sm mt-1">
                    {language === "cs" ? "jednorázový poplatek" : "one-time fee"}
                  </p>
                  <motion.button
                    onClick={toggleStarterKit}
                    className={`mt-4 w-full py-2 px-4 rounded-lg font-medium transition-colors duration-300 ${
                      starterKitAdded
                        ? "bg-green-100 text-green-800 hover:bg-green-200"
                        : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {starterKitAdded
                      ? language === "cs"
                        ? "✓ Přidáno do objednávky"
                        : "✓ Added to Order"
                      : language === "cs"
                      ? "Přidat do objednávky"
                      : "Add to Order"}
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Trust Indicators */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        {[1, 2, 3].map((item, index) => (
          <motion.div 
            key={index}
            className="bg-white p-6 rounded-xl shadow-sm text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            whileHover={{ y: -5 }}
          >
            <div className="text-blue-600 mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-blue-50">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {index === 0 ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                ) : index === 1 ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                )}
              </svg>
            </div>
            <h4 className="font-bold text-lg mt-4">
              {language === "cs" 
                ? index === 0 
                  ? "100% záruka spokojenosti" 
                  : index === 1 
                    ? "Pozadí a bezpečnost" 
                    : "Ekologicky šetrné produkty"
                : index === 0 
                  ? "100% Satisfaction Guarantee" 
                  : index === 1 
                    ? "Background Checked & Insured" 
                    : "Eco-Friendly Products"}
            </h4>
            <p className="text-gray-600 mt-2 text-sm">
              {language === "cs"
                ? index === 0
                  ? "Pokud nebudete spokojeni, vrátíme peníze"
                  : index === 1
                    ? "Všichni naši zaměstnanci jsou prověřeni a pojištěni"
                    : "Používáme pouze bezpečné, ekologické čisticí prostředky"
                : index === 0
                  ? "If you're not satisfied, we'll make it right or refund your money"
                  : index === 1
                    ? "All our cleaners are background checked and fully insured"
                    : "We use only safe, environmentally friendly cleaning products"}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Date Picker Modal */}
      {showDatePicker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className="bg-white rounded-2xl p-6 max-w-md w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              {language === "cs" ? "Vyberte datum úklidu" : "Select Cleaning Date"}
            </h3>
            <p className="text-gray-600 mb-6">
              {language === "cs" 
                ? "Vyberte datum, kdy byste chtěli úklid. Musí být alespoň 7 dní dopředu." 
                : "Select a date for your cleaning. Must be at least 7 days in advance."}
            </p>
            
            <DayPicker
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              locale={language === "cs" ? cs : enUS}
              disabled={{ before: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) }}
              className="flex justify-center"
            />
            
            <div className="flex justify-between mt-6">
              <button
                onClick={() => setShowDatePicker(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium rounded-lg"
              >
                {language === "cs" ? "Zrušit" : "Cancel"}
              </button>
              <button
                onClick={confirmDateAndAddToCart}
                disabled={!selectedDate}
                className={`px-4 py-2 font-medium rounded-lg ${
                  selectedDate
                    ? "bg-blue-600 hover:bg-blue-700 text-white"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                }`}
              >
                {language === "cs" ? "Potvrdit" : "Confirm"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}