import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import Loader from "./components/Loader";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Portfolio from "./components/Portfolio";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import FloatingControls from "./components/FloatingControls";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [selectedWebsiteType, setSelectedWebsiteType] = useState("");

  // Sync index.html dark classes
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  const handleOpenOrderForm = () => {
    const targetElement = document.querySelector("#kontak");
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleServiceSelect = (serviceName: string) => {
    setSelectedWebsiteType(serviceName);
    handleOpenOrderForm();
  };

  const handleWhatsAppRedirect = () => {
    window.open("https://wa.me/6283830246639", "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
          darkMode ? "bg-navy-950 text-white" : "bg-white text-navy-900"
        }`}>
          {/* Header section navigation */}
          <Header
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            onOpenOrderForm={handleOpenOrderForm}
          />

          {/* Core main visual modules page section stack */}
          <main>
            {/* Hero promo splash section */}
            <Hero
              onOrderClick={handleOpenOrderForm}
              onWhatsAppClick={handleWhatsAppRedirect}
            />

            {/* Premium Services section */}
            <Services
              onServiceSelect={handleServiceSelect}
              darkMode={darkMode}
            />

            {/* Core Advantages section */}
            <Features
              darkMode={darkMode}
            />

            {/* Luxury transparent pricing section */}
            <Pricing
              onOrderClick={handleOpenOrderForm}
              darkMode={darkMode}
            />

            {/* Portfolio gallery showroom with responsive device simulator */}
            <Portfolio
              darkMode={darkMode}
            />

            {/* Interactive WhatsApp Order validation submission form */}
            <ContactForm
              selectedWebsiteType={selectedWebsiteType}
              setSelectedWebsiteType={setSelectedWebsiteType}
              darkMode={darkMode}
            />
          </main>

          {/* Footer branding copyright credentials */}
          <Footer
            darkMode={darkMode}
          />

          {/* Floating actions promo modal checklist + Pulsating WhatsApp, top scroll utilities */}
          <FloatingControls
            onOrderClick={handleOpenOrderForm}
            onWhatsAppClick={handleWhatsAppRedirect}
            darkMode={darkMode}
          />
        </div>
      )}
    </>
  );
}
