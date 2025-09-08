"use client";

import { useState } from "react";
import { CompanyQuoteFormData } from "@/lib/types";
import { useLanguage } from "@/hooks/useLanguage";

export default function CompanyQuoteForm() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState<CompanyQuoteFormData>({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    propertyType: "",
    squareFootage: "",
    numberOfEmployees: "",
    specialRequirements: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    
    try {
      const response = await fetch("/api/company-quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      
      if (result.success) {
        setSubmitSuccess(true);
        // Reset form
        setFormData({
          companyName: "",
          contactPerson: "",
          email: "",
          phone: "",
          propertyType: "",
          squareFootage: "",
          numberOfEmployees: "",
          specialRequirements: ""
        });
      } else {
        setSubmitError(result.message || "There was an error submitting your request. Please try again.");
      }
    } catch (error) {
      setSubmitError("There was an error submitting your request. Please try again.");
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto text-center">
        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          {language === "cs" ? "Děkujeme!" : "Thank You!"}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-6">
          {language === "cs" 
            ? "Obdrželi jsme váš požadavek a specialista vás během 24 hodin kontaktuje s vaší personalizovanou nabídkou." 
            : "We've received your request and a cleaning specialist will contact you within 24 hours with your personalized quote."}
        </p>
        <button
          onClick={() => setSubmitSuccess(false)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300"
        >
          {language === "cs" ? "Odeslat další požadavek" : "Submit Another Request"}
        </button>
      </div>
    );
  }

  const propertyTypeOptions = [
    { value: "office", label: language === "cs" ? "Kancelářská budova" : "Office Building" },
    { value: "retail", label: language === "cs" ? "Maloobchodní prostor" : "Retail Space" },
    { value: "medical", label: language === "cs" ? "Zdravotnické zařízení" : "Medical Facility" },
    { value: "industrial", label: language === "cs" ? "Průmyslový objekt" : "Industrial Facility" },
    { value: "restaurant", label: language === "cs" ? "Restaurace/Kuchyně" : "Restaurant/Kitchen" },
    { value: "other", label: language === "cs" ? "Jiné" : "Other" }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          {language === "cs" 
            ? "Získejte nabídku pro vaši firmu" 
            : "Get a Quote for Your Business"}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {language === "cs" 
            ? "Vyplňte formulář níže a naši specialisté na komerční úklid vám poskytnou přizpůsobenou nabídku pro vaše obchodní potřeby." 
            : "Fill out the form below and our commercial cleaning specialists will provide a customized quote for your business needs."}
        </p>
      </div>

      {submitError && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="companyName" className="block text-gray-700 font-medium mb-2">
              {language === "cs" ? "Název společnosti *" : "Company Name *"}
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder={language === "cs" ? "Zadejte název společnosti" : "Enter your company name"}
            />
          </div>

          <div>
            <label htmlFor="contactPerson" className="block text-gray-700 font-medium mb-2">
              {language === "cs" ? "Kontaktní osoba *" : "Contact Person *"}
            </label>
            <input
              type="text"
              id="contactPerson"
              name="contactPerson"
              value={formData.contactPerson}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder={language === "cs" ? "Celé jméno" : "Full name"}
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
              {language === "cs" ? "E-mailová adresa *" : "Email Address *"}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="your.email@company.com"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
              {language === "cs" ? "Telefonní číslo *" : "Phone Number *"}
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder={language === "cs" ? "+420 123 456 789" : "(123) 456-7890"}
            />
          </div>

          <div>
            <label htmlFor="propertyType" className="block text-gray-700 font-medium mb-2">
              {language === "cs" ? "Typ nemovitosti *" : "Property Type *"}
            </label>
            <select
              id="propertyType"
              name="propertyType"
              value={formData.propertyType}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">
                {language === "cs" ? "Vyberte typ nemovitosti" : "Select property type"}
              </option>
              {propertyTypeOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="squareFootage" className="block text-gray-700 font-medium mb-2">
              {language === "cs" ? "Podlahová plocha (m²) *" : "Square Footage (m²) *"}
            </label>
            <input
              type="number"
              id="squareFootage"
              name="squareFootage"
              value={formData.squareFootage}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder={language === "cs" ? "Celková podlahová plocha" : "Total square footage"}
            />
          </div>

          <div>
            <label htmlFor="numberOfEmployees" className="block text-gray-700 font-medium mb-2">
              {language === "cs" ? "Počet zaměstnanců" : "Number of Employees"}
            </label>
            <input
              type="number"
              id="numberOfEmployees"
              name="numberOfEmployees"
              value={formData.numberOfEmployees}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder={language === "cs" ? "Přibližný počet" : "Approximate number"}
            />
          </div>
        </div>

        <div>
          <label htmlFor="specialRequirements" className="block text-gray-700 font-medium mb-2">
            {language === "cs" ? "Zvláštní požadavky" : "Special Requirements"}
          </label>
          <textarea
            id="specialRequirements"
            name="specialRequirements"
            value={formData.specialRequirements}
            onChange={handleChange}
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder={language === "cs" 
              ? "Jakékoliv zvláštní požadavky na úklid, konkrétní dny/časy atd." 
              : "Any special cleaning requirements, specific days/times, etc."}
          ></textarea>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300 ${
              isSubmitting ? "opacity-75 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting 
              ? (language === "cs" ? "Odesílání..." : "Submitting...") 
              : (language === "cs" ? "Vyžádat komerční nabídku" : "Request Commercial Quote")}
          </button>
        </div>
      </form>

      <div className="mt-10 bg-blue-50 rounded-xl p-6">
        <h3 className="font-bold text-lg text-gray-800 mb-3">
          {language === "cs" 
            ? "Komerční úklidové služby zahrnují:" 
            : "Commercial Cleaning Services Include:"}
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            language === "cs" 
              ? "Denní, týdenní nebo dvoutýdenní plány úklidu" 
              : "Daily, weekly, or bi-weekly cleaning schedules",
            language === "cs" 
              ? "Údržba koberců a podlah" 
              : "Carpet and floor maintenance",
            language === "cs" 
              ? "Mytí oken" 
              : "Window cleaning",
            language === "cs" 
              ? "Dezinfekce WC" 
              : "Restroom sanitization",
            language === "cs" 
              ? "Odvoz odpadků a třídění" 
              : "Trash removal and recycling",
            language === "cs" 
              ? "Dezinfekční služby" 
              : "Disinfection services",
            language === "cs" 
              ? "Specializovaný úklid pro zdravotnická/průmyslová zařízení" 
              : "Specialized cleaning for medical/industrial facilities",
            language === "cs" 
              ? "Zákaznická podpora 24/7" 
              : "24/7 customer support"
          ].map((service, index) => (
            <li key={index} className="flex items-start">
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
              <span className="text-gray-700">{service}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}