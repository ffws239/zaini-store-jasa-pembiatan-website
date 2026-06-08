import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon, Sparkles, MessageSquareCode } from "lucide-react";

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  onOpenOrderForm: () => void;
}

export default function Header({ darkMode, setDarkMode, onOpenOrderForm }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "#beranda" },
    { name: "Layanan", href: "#layanan" },
    { name: "Keunggulan", href: "#keunggulan" },
    { name: "Harga", href: "#harga" },
    { name: "Portofolio", href: "#portofolio" },
    { name: "Kontak", href: "#kontak" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      id="header-nav"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? "bg-navy-950/80 backdrop-blur-md shadow-lg border-b border-gold-primary/20 py-3"
            : "bg-white/80 backdrop-blur-md shadow-md border-b border-navy-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* LOGO AREA */}
        <a href="#beranda" className="flex items-center space-x-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-b from-navy-900 to-navy-950 shadow-md border border-gold-primary group-hover:scale-105 transition-transform duration-300">
            <span className="font-display text-sm font-black text-gold-primary">ZS</span>
          </div>
          <span className="font-display text-lg font-extrabold tracking-widest text-navy-900 dark:text-white uppercase">
            Zaini<span className="gold-gradient-text ml-1">Store</span>
          </span>
        </a>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-medium tracking-wide text-navy-600 hover:text-gold-primary dark:text-navy-200 dark:hover:text-gold-primary transition-colors duration-200 relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* RIGHT SIDE CONTROLS */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Light/Dark Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full border border-navy-200 dark:border-navy-800 text-navy-600 dark:text-navy-300 hover:bg-navy-50 dark:hover:bg-navy-900/60 transition-all duration-200"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={18} className="text-gold-primary" /> : <Moon size={18} />}
          </button>

          {/* Action Order Button */}
          <button
            onClick={onOpenOrderForm}
            className="relative px-5 py-2.5 rounded-full font-display text-xs font-bold uppercase tracking-wider text-navy-950 bg-linear-to-r from-gold-primary via-gold-bright to-gold-primary shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 cursor-pointer flex items-center gap-1.5"
          >
            <Sparkles size={14} className="animate-spin" style={{ animationDuration: "3s" }} />
            Pesan Sekarang
          </button>
        </div>

        {/* MOBILE TRIGGER */}
        <div className="flex items-center space-x-3 md:hidden">
          {/* Mobile Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full border border-navy-200 dark:border-navy-800 text-navy-600 dark:text-navy-300"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={16} className="text-gold-primary" /> : <Moon size={16} />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-navy-700 dark:text-navy-200 hover:bg-navy-100 dark:hover:bg-navy-900 rounded-md"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAV MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-navy-100 dark:border-navy-800 bg-white dark:bg-navy-950/95 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block px-3 py-2.5 rounded-md text-base font-semibold text-navy-700 hover:bg-navy-50 dark:text-navy-200 dark:hover:bg-navy-900 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenOrderForm();
                  }}
                  className="w-full py-3 rounded-xl font-display text-center font-bold text-navy-950 bg-linear-to-r from-gold-primary via-gold-bright to-gold-primary shadow-md block cursor-pointer"
                >
                  Pesan Sekarang
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
