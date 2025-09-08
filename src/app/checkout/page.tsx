"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/hooks/useLanguage";
import { formatPrice, getCurrencyByLanguage } from "@/lib/currency";
import { format } from "date-fns";
import { cs, enUS } from "date-fns/locale";
import Link from "next/link";

export default function CheckoutPage() {
  const { cartItems, getTotalPrice, getTotalPriceCS, clearCart } = useCart();
  const { language } = useLanguage();
  const [currency, setCurrency] = useState(getCurrencyByLanguage(language));
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    notes: ""
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [errors, setErrors] = useState<any>({});

  useEffect(() => {
    setCurrency(getCurrencyByLanguage(language));
  }, [language]);

  const locale = language === "cs" ? cs : enUS;

  const validateForm = () => {
    const newErrors: any = {};
    if (!formData.name.trim()) {
      newErrors.name = language === "cs" ? "Jméno je povinné" : "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = language === "cs" ? "Email je povinný" : "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = language === "cs" ? "Neplatný email" : "Invalid email";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = language === "cs" ? "Telefon je povinný" : "Phone is required";
    }
    if (!formData.address.trim()) {
      newErrors.address = language === "cs" ? "Adresa je povinná" : "Address is required";
    }
    if (!formData.city.trim()) {
      newErrors.city = language === "cs" ? "Město je povinné" : "City is required";
    }
    if (!formData.postalCode.trim()) {
      newErrors.postalCode = language === "cs" ? "PSČ je povinné" : "Postal code is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // In a real app, this would send the order to your backend
      console.log("Order placed:", { cartItems, formData });
      setOrderPlaced(true);
      clearCart();
    }
  };

  const totalPrice = language === "cs" ? getTotalPriceCS() : getTotalPrice();
  const currencyCode = currency.code;

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-16">
        <div className="container mx-auto px-4">
          <motion.div 
            className="bg-white rounded-xl shadow-sm p-8 max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-5xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {language === "cs" ? "Váš košík je prázdný" : "Your Cart is Empty"}
            </h2>
            <p className="text-gray-600 mb-6">
              {language === "cs" 
                ? "Přidejte nějaké balíčky do košíku a začněte si rezervovat úklid" 
                : "Add some packages to your cart to start booking your cleaning"}
            </p>
            <Link 
              href="/bundles" 
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300"
            >
              {language === "cs" ? "Prohlédnout balíčky" : "View Packages"}
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-16">
        <div className="container mx-auto px-4">
          <motion.div 
            className="bg-white rounded-xl shadow-sm p-8 max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-5xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {language === "cs" ? "Objednávka byla odeslána!" : "Order Placed Successfully!"}
            </h2>
            <p className="text-gray-600 mb-6">
              {language === "cs" 
                ? "Děkujeme za vaši objednávku. Brzy vás budeme kontaktovat potvrzení." 
                : "Thank you for your order. We'll contact you shortly with confirmation."}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                href="/" 
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300 text-center"
              >
                {language === "cs" ? "Zpět na domovskou stránku" : "Back to Home"}
              </Link>
              <Link 
                href="/bundles" 
                className="inline-block bg-white hover:bg-gray-100 text-blue-600 border border-blue-600 font-medium py-3 px-6 rounded-lg transition-colors duration-300 text-center"
              >
                {language === "cs" ? "Zarezervovat další úklid" : "Book Another Cleaning"}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-16">
      <div className="container mx-auto px-4">
        <motion.h1 
          className="text-3xl font-bold text-gray-800 mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {language === "cs" ? "Pokladna" : "Checkout"}
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Order Summary */}
          <motion.div 
            className="bg-white rounded-xl shadow-sm p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {language === "cs" ? "Shrnutí objednávky" : "Order Summary"}
            </h2>
            
            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-start border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                  <div>
                    <h3 className="font-medium text-gray-800">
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
                    <p className="text-sm text-gray-500 mt-1">
                      {language === "cs" ? "Množství:" : "Quantity:"} {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-800">
                      {formatPrice(
                        language === "cs" ? item.priceCS * item.quantity : item.price * item.quantity,
                        currencyCode
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span>{language === "cs" ? "Celková cena:" : "Total:"}</span>
                <span className="text-blue-600">
                  {formatPrice(totalPrice, currencyCode)}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Checkout Form */}
          <motion.div 
            className="bg-white rounded-xl shadow-sm p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {language === "cs" ? "Platební údaje" : "Payment Details"}
            </h2>
            
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    {language === "cs" ? "Jméno a příjmení" : "Full Name"} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      {language === "cs" ? "Email" : "Email"} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      {language === "cs" ? "Telefon" : "Phone"} *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.phone ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                    {language === "cs" ? "Adresa" : "Address"} *
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.address ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                      {language === "cs" ? "Město" : "City"} *
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.city ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-1">
                      {language === "cs" ? "PSČ" : "Postal Code"} *
                    </label>
                    <input
                      type="text"
                      id="postalCode"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.postalCode ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {errors.postalCode && <p className="text-red-500 text-sm mt-1">{errors.postalCode}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                    {language === "cs" ? "Poznámky k objednávce" : "Order Notes"}
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-300"
                  >
                    {language === "cs" ? "Potvrdit objednávku" : "Place Order"}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}