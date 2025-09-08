"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/useLanguage";

export default function Home() {
  const { language } = useLanguage();

  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: language === "cs" ? "100% záruka spokojenosti" : "100% Satisfaction Guarantee",
      description: language === "cs" 
        ? "Pokud nebudete spokojeni, vrátíme peníze" 
        : "If you're not completely satisfied, we'll re-clean or refund your money."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: language === "cs" ? "Pozadí a bezpečnost" : "Insured & Background Checked",
      description: language === "cs"
        ? "Všichni naši zaměstnanci jsou prověřeni a pojištěni"
        : "All our cleaners are fully insured and pass rigorous background checks."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: language === "cs" ? "Ekologicky šetrné produkty" : "Eco-Friendly Products",
      description: language === "cs"
        ? "Používáme pouze bezpečné, ekologické čisticí prostředky"
        : "We use only safe, environmentally friendly cleaning products."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <motion.div 
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-gray-800 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {language === "cs" 
              ? "Profesionální úklidové služby" 
              : "Professional Cleaning Services"}
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-600 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {language === "cs"
              ? "Expertní řešení úklidu pro domácnosti a firmy. Spokojenost zaručena naši 100% zárukou."
              : "Expert cleaning solutions for homes and businesses. Satisfaction guaranteed with our 100% money-back guarantee."}
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link 
              href="/bundles" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300 text-center shadow-lg hover:shadow-xl"
            >
              {language === "cs" ? "Zobrazit balíčky" : "View Our Packages"}
            </Link>
            <Link 
              href="/bundles?tab=company" 
              className="bg-white hover:bg-gray-100 text-blue-600 border border-blue-600 font-medium py-3 px-8 rounded-lg transition-colors duration-300 text-center shadow hover:shadow-md"
            >
              {language === "cs" ? "Získat firemní nabídku" : "Get a Business Quote"}
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">10K+</div>
            <div className="text-gray-600">{language === "cs" ? "Spokojených zákazníků" : "Happy Customers"}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">500+</div>
            <div className="text-gray-600">{language === "cs" ? "Profesionálních úklízečů" : "Professional Cleaners"}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">99%</div>
            <div className="text-gray-600">{language === "cs" ? "Spokojenost zákazníků" : "Customer Satisfaction"}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">24/7</div>
            <div className="text-gray-600">{language === "cs" ? "Podpora zákazníků" : "Customer Support"}</div>
          </div>
        </motion.div>
      </div>

      {/* Features Section */}
      <motion.div 
        className="py-16 bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              {language === "cs" ? "Proč si vybrat nás?" : "Why Choose Us?"}
            </h2>
            <p className="text-gray-600">
              {language === "cs"
                ? "Naše závazky vůči vám a vašemu domova nebo firmě"
                : "Our commitments to you and your home or business"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-sm text-center border border-blue-100"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
              >
                <div className="text-blue-600 mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div 
        className="py-16 bg-gradient-to-r from-blue-500 to-indigo-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {language === "cs" ? "Připraveni začít?" : "Ready to Get Started?"}
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            {language === "cs"
              ? "Zarezervujte si úklid ještě dnes a získejte 10% slevu na první službu"
              : "Book a cleaning today and get 10% off your first service"}
          </p>
          <Link 
            href="/bundles" 
            className="inline-block bg-white text-blue-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-300 shadow-lg hover:shadow-xl"
          >
            {language === "cs" ? "Zarezervovat úklid" : "Book a Cleaning"}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}