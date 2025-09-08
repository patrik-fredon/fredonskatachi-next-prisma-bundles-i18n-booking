import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";

export default function Footer() {
  const { language } = useLanguage();

  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">CleanPro</h3>
            <p className="text-gray-400">
              {language === "cs"
                ? "Profesionální úklidové služby pro domácnosti a firmy. Spokojenost zaručena."
                : "Professional cleaning services for homes and businesses. Satisfaction guaranteed."}
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">
              {language === "cs" ? "Služby" : "Services"}
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/bundles" className="hover:text-white transition-colors">
                  {language === "cs" ? "Pravidelný úklid" : "Regular Cleaning"}
                </Link>
              </li>
              <li>
                <Link href="/bundles" className="hover:text-white transition-colors">
                  {language === "cs" ? "Hloubkový úklid" : "Deep Cleaning"}
                </Link>
              </li>
              <li>
                <Link href="/bundles" className="hover:text-white transition-colors">
                  {language === "cs" ? "Úklid při stěhování" : "Move-In/Move-Out"}
                </Link>
              </li>
              <li>
                <Link href="/bundles" className="hover:text-white transition-colors">
                  {language === "cs" ? "Úklid kanceláře" : "Office Cleaning"}
                </Link>
              </li>
              <li>
                <Link href="/bundles" className="hover:text-white transition-colors">
                  {language === "cs" ? "Specializované služby" : "Specialized Services"}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">
              {language === "cs" ? "Společnost" : "Company"}
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  {language === "cs" ? "O nás" : "About Us"}
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  {language === "cs" ? "Náš tým" : "Our Team"}
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  {language === "cs" ? "Kariéra" : "Careers"}
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  {language === "cs" ? "Reference" : "Testimonials"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  {language === "cs" ? "Kontakt" : "Contact"}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">
              {language === "cs" ? "Kontakt" : "Contact"}
            </h4>
            <address className="not-italic text-gray-400">
              <p>123 Clean Street</p>
              <p>Prague, Czech Republic</p>
              <p className="mt-2">info@cleaningservices.cz</p>
              <p>+420 123 456 789</p>
            </address>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            {language === "cs"
              ? "Profesionální úklidové služby. Všechna práva vyhrazena."
              : "Professional Cleaning Services. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}