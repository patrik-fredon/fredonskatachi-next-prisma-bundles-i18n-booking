"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/hooks/useLanguage";
import { formatPrice, getCurrencyByLanguage } from "@/lib/currency";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { cs, enUS } from "date-fns/locale";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, getTotalPriceCS } = useCart();
  const { language } = useLanguage();
  const [currency, setCurrency] = useState(getCurrencyByLanguage(language));
  
  const locale = language === "cs" ? cs : enUS;

  const handleQuantityChange = (id: string, newQuantity: number) => {
    updateQuantity(id, newQuantity);
  };

  const handleRemoveItem = (id: string) => {
    removeFromCart(id);
  };

  const totalPrice = language === "cs" ? getTotalPriceCS() : getTotalPrice();
  const currencyCode = currency.code;

  if (cartItems.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 text-center">
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          {language === "cs" ? "Váš košík je prázdný" : "Your cart is empty"}
        </h3>
        <p className="text-gray-500">
          {language === "cs" 
            ? "Přidejte nějaké balíčky do košíku a začněte si rezervovat úklid" 
            : "Add some packages to your cart to start booking your cleaning"}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {language === "cs" ? "Váš košík" : "Your Cart"}
        </h2>
        
        <div className="space-y-4">
          {cartItems.map((item) => (
            <motion.div 
              key={item.id}
              className="flex items-center border-b border-gray-200 pb-4 last:border-0 last:pb-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">
                  {language === "cs" ? item.packageNameCS : item.packageName}
                </h3>
                
                {item.date && (
                  <p className="text-sm text-gray-500 mt-1">
                    {language === "cs" ? "Datum úklidu:" : "Cleaning date:"}{" "}
                    {format(new Date(item.date), "PPP", { locale })}
                  </p>
                )}
                
                {item.starterKit && (
                  <p className="text-sm text-blue-600 mt-1">
                    {language === "cs" ? "Se startovací sadou" : "With starter kit"}
                  </p>
                )}
                
                <p className="text-lg font-bold text-blue-600 mt-2">
                  {formatPrice(
                    language === "cs" ? item.priceCS * item.quantity : item.price * item.quantity,
                    currencyCode
                  )}
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-lg"
                  >
                    -
                  </button>
                  <span className="px-3 py-1">{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-lg"
                  >
                    +
                  </button>
                </div>
                
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="border-t border-gray-200 pt-4 mt-6">
          <div className="flex justify-between text-lg font-bold">
            <span>{language === "cs" ? "Celková cena:" : "Total:"}</span>
            <span className="text-blue-600">
              {formatPrice(totalPrice, currencyCode)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}