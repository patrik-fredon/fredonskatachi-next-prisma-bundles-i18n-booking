"use client";

import { useState } from "react";
import { format } from "date-fns";
import { cs, enUS } from "date-fns/locale";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useLanguage } from "@/hooks/useLanguage";
import { CustomService } from "@/lib/types";
import { supabase } from "@/lib/supabaseClient";

export default function CustomPackageBuilder() {
  const { language } = useLanguage();
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [propertyType, setPropertyType] = useState("");
  const [squareFootage, setSquareFootage] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [specialRequirements, setSpecialRequirements] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [customServices, setCustomServices] = useState<CustomService[]>([
    {
      id: 1,
      name: "Regular cleaning (weekly/bi-weekly)",
      nameCS: "Pravidelný úklid (týdně/dvoutýdně)",
      description: "Ongoing maintenance cleaning",
      descriptionCS: "Průběžný úklid"
    },
    {
      id: 2,
      name: "Deep cleaning",
      nameCS: "Hloubkový úklid",
      description: "Thorough one-time cleaning",
      descriptionCS: "Důkladný jednorázový úklid"
    },
    {
      id: 3,
      name: "Move-in/Move-out cleaning",
      nameCS: "Úklid při nastěhování/vystěhování",
      description: "Comprehensive cleaning for transitions",
      descriptionCS: "Komplexní úklid při přestěhování"
    },
    {
      id: 4,
      name: "Office cleaning",
      nameCS: "Úklid kanceláře",
      description: "Professional workspace cleaning",
      descriptionCS: "Profesionální úklid pracovního prostoru"
    },
    {
      id: 5,
      name: "Post-construction cleaning",
      nameCS: "Úklid po stavebních pracích",
      description: "Cleaning after renovation or construction",
      descriptionCS: "Úklid po rekonstrukci nebo stavebních pracích"
    },
    {
      id: 6,
      name: "Carpet cleaning",
      nameCS: "Čištění koberců",
      description: "Deep carpet cleaning and stain removal",
      descriptionCS: "Hloubkové čištění koberců a odstranění skvrn"
    },
    {
      id: 7,
      name: "Window cleaning",
      nameCS: "Mytí oken",
      description: "Interior and exterior window cleaning",
      descriptionCS: "Mytí oken zevnitř i zvenčí"
    },
    {
      id: 8,
      name: "Upholstery cleaning",
      nameCS: "Čištění čalounění",
      description: "Furniture and upholstery cleaning",
      descriptionCS: "Čištění nábytku a čalounění"
    }
  ]);

  const toggleService = (id: number) => {
    setSelectedServices(prev => 
      prev.includes(id) 
        ? prev.filter(serviceId => serviceId !== id) 
        : [...prev, id]
    );
  };

  const handleSubmit = () => {
    if (selectedServices.length === 0) {
      alert(language === "cs" 
        ? "Vyberte prosím alespoň jednu službu" 
        : "Please select at least one service"
      );
      return;
    }
    
    setShowDatePicker(true);
  };

  const confirmDateAndSubmit = async () => {
    if (!selectedDate) return;

    // In a real app, this would connect to your API
    const requestData = {
      services: selectedServices,
      propertyType,
      squareFootage,
      bedrooms,
      bathrooms,
      specialRequirements,
      date: selectedDate,
      language
    };

    console.log("Custom package request:", requestData);
    
    // Simulate API call
    try {
      // In a real app, you would send this to your API
      // const response = await fetch('/api/custom-package', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(requestData)
      // });
      
      const locale = language === "cs" ? cs : enUS;
      alert(language === "cs" 
        ? `Děkujeme! Váš požadavek byl odeslán. Termín úklidu: ${format(selectedDate!, "PPP", { locale })}. Specialista vás během 24 hodin kontaktuje.` 
        : `Thank you! Your request has been submitted. Cleaning date: ${format(selectedDate!, "PPP", { locale })}. A specialist will contact you within 24 hours.`
      );
      
      // Reset form
      setSelectedServices([]);
      setPropertyType("");
      setSquareFootage("");
      setBedrooms("");
      setBathrooms("");
      setSpecialRequirements("");
      setShowDatePicker(false);
      setSelectedDate(undefined);
    } catch (error) {
      console.error("Error submitting custom package request:", error);
      alert(language === "cs" 
        ? "Při odesílání požadavku došlo k chybě. Prosím zkuste to znovu." 
        : "An error occurred while submitting your request. Please try again."
      );
    }
  };

  const getName = (item: CustomService) => (language === "cs" ? item.nameCS : item.name);
  const getDescription = (item: CustomService) => (language === "cs" ? item.descriptionCS : item.description);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          {language === "cs" 
            ? "Sestavte si vlastní balíček úklidu" 
            : "Build Your Custom Cleaning Package"}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {language === "cs" 
            ? "Vytvořte si plán úklidu podle svých potřeb. Vyberte si služby, které chcete, a my vám připravíme individuální nabídku." 
            : "Create a cleaning plan tailored to your specific needs. Select the services you want and we'll provide a custom quote."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            {language === "cs" ? "Výběr služeb" : "Service Selection"}
          </h3>
          
          <div className="space-y-4">
            {customServices.map((service) => (
              <div 
                key={service.id} 
                className={`flex items-start p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedServices.includes(service.id)
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
                onClick={() => toggleService(service.id)}
              >
                <input 
                  type="checkbox" 
                  checked={selectedServices.includes(service.id)}
                  onChange={() => toggleService(service.id)}
                  className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500 mt-1"
                />
                <div className="ml-3">
                  <label className="text-gray-700 font-medium">
                    {getName(service)}
                  </label>
                  <p className="text-sm text-gray-500 mt-1">
                    {getDescription(service)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            {language === "cs" ? "Detaily nemovitosti" : "Property Details"}
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">
                {language === "cs" ? "Typ nemovitosti" : "Property Type"}
              </label>
              <select 
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">
                  {language === "cs" ? "Vyberte typ" : "Select type"}
                </option>
                <option value="house">
                  {language === "cs" ? "Dům" : "House"}
                </option>
                <option value="apartment">
                  {language === "cs" ? "Byt" : "Apartment/Condo"}
                </option>
                <option value="office">
                  {language === "cs" ? "Kancelář" : "Office"}
                </option>
                <option value="commercial">
                  {language === "cs" ? "Komerční prostor" : "Commercial Space"}
                </option>
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">
                {language === "cs" ? "Podlahová plocha (m²)" : "Square Footage (m²)"}
              </label>
              <input 
                type="number" 
                value={squareFootage}
                onChange={(e) => setSquareFootage(e.target.value)}
                placeholder={language === "cs" ? "Zadejte metry čtvereční" : "Enter square meters"}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">
                {language === "cs" ? "Počet místností" : "Number of Rooms"}
              </label>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="number" 
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  placeholder={language === "cs" ? "Místnosti" : "Rooms"}
                  className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <input 
                  type="number" 
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  placeholder={language === "cs" ? "Koupelny" : "Bathrooms"}
                  className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">
                {language === "cs" ? "Zvláštní požadavky" : "Special Requirements"}
              </label>
              <textarea 
                value={specialRequirements}
                onChange={(e) => setSpecialRequirements(e.target.value)}
                placeholder={language === "cs" 
                  ? "Jakékoliv zvláštní požadavky nebo poznámky..." 
                  : "Any special requests or requirements..."}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              ></textarea>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 text-center">
        <button 
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300"
        >
          {language === "cs" ? "Získat individuální nabídku" : "Get Custom Quote"}
        </button>
        <p className="text-gray-500 text-sm mt-4">
          {language === "cs" 
            ? "Specialista vás během 24 hodin kontaktuje s vaší personalizovanou nabídkou" 
            : "A cleaning specialist will contact you within 24 hours with your personalized quote"}
        </p>
      </div>

      {/* Date Picker Modal */}
      {showDatePicker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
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
                onClick={confirmDateAndSubmit}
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
          </div>
        </div>
      )}
    </div>
  );
}