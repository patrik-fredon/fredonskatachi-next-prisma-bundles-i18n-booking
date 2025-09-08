"use client";

export default function BundlesTabs({
  activeTab,
  setActiveTab
}: {
  activeTab: "default" | "custom" | "company";
  setActiveTab: (tab: "default" | "custom" | "company") => void;
}) {
  return (
    <div className="w-full">
      <div className="flex flex-wrap justify-center border-b border-gray-200">
        <button
          className={`py-4 px-6 font-medium text-sm md:text-base transition-colors duration-300 ${
            activeTab === "default"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("default")}
        >
          Our Cleaning Packages
        </button>
        <button
          className={`py-4 px-6 font-medium text-sm md:text-base transition-colors duration-300 ${
            activeTab === "custom"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("custom")}
        >
          Custom Package Builder
        </button>
        <button
          className={`py-4 px-6 font-medium text-sm md:text-base transition-colors duration-300 ${
            activeTab === "company"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("company")}
        >
          Company Cleaning Services
        </button>
      </div>
    </div>
  );
}