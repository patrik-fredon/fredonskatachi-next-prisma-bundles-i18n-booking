"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import DefaultBundles from "@/components/DefaultBundles";
import CustomPackageBuilder from "@/components/CustomPackageBuilder";
import CompanyQuoteForm from "@/components/CompanyQuoteForm";
import BundlesTabs from "@/components/BundlesTabs";
import { useLanguage } from "@/hooks/useLanguage";

export default function BundlesPage() {
  const [activeTab, setActiveTab] = useState<"default" | "custom" | "company">("default");
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <motion.header 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {language === "cs" 
              ? "Profesionální úklidové služby" 
              : "Professional Cleaning Services"}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {language === "cs"
              ? "Vyberte si z našich odborně vytvořených úklidových balíčků nebo si vytvořte vlastní řešení"
              : "Choose from our expertly curated cleaning packages or create your own custom solution"}
          </p>
        </motion.header>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <BundlesTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        </motion.div>

        {/* Tab Content */}
        <motion.div 
          className="mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {activeTab === "default" && <DefaultBundles />}
          {activeTab === "custom" && <CustomPackageBuilder />}
          {activeTab === "company" && <CompanyQuoteForm />}
        </motion.div>
      </div>
    </div>
  );
}