import React from "react";
import { motion } from "motion/react";
import { MessageSquare, Mail, Phone, ArrowUpRight, ShieldCheck } from "lucide-react";

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer
      className={`border-t transition-colors duration-300 ${
        darkMode
          ? "bg-navy-950 border-navy-900 text-white"
          : "bg-white border-gray-150 text-navy-900"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Column 1 - Brand Info */}
          <div className="md:col-span-5 space-y-4 text-left">
            <a href="#beranda" onClick={(e) => handleNavClick(e, "#beranda")} className="flex items-center space-x-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-b from-navy-900 to-navy-950 shadow-md border border-gold-primary">
                <span className="font-display text-sm font-black text-gold-primary">ZS</span>
              </div>
              <span className="font-display text-lg font-extrabold tracking-widest uppercase">
                Zaini<span className="gold-gradient-text ml-1">Store</span>
              </span>
            </a>
            <p className="text-xs text-navy-500 dark:text-navy-300 leading-relaxed font-light max-w-sm">
              Zaini Store adalah penyedia jasa pembuatan website premium, professional, modern, cepat, dan terpercaya dengan harga super hemat khusus pertumbuhan UMKM digital Nusantara.
            </p>
            <div className="flex gap-2 text-xs font-mono text-gold-primary items-center">
              <ShieldCheck size={14} />
              <span>100% GARANSI KEAMANAN LAYANAN</span>
            </div>
          </div>

          {/* Column 2 - Quick Links Navigation */}
          <div className="md:col-span-3 text-left">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-navy-950 dark:text-white mb-4">
              Navigasi Cepat
            </h4>
            <div className="space-y-2">
              {[
                { name: "Beranda", href: "#beranda" },
                { name: "Layanan", href: "#layanan" },
                { name: "Keunggulan", href: "#keunggulan" },
                { name: "Harga", href: "#harga" },
                { name: "Portofolio", href: "#portofolio" },
                { name: "Kontak", href: "#kontak" }
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center text-xs text-navy-500 dark:text-navy-300 hover:text-gold-primary transition-colors py-1 group"
                >
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity mr-1" />
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3 - Official Contacts */}
          <div className="md:col-span-4 text-left space-y-4">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-navy-950 dark:text-white mb-4">
              Hubungi Kami
            </h4>
            
            <div className="space-y-3">
              {/* WhatsApp clicker link */}
              <a
                href="https://wa.me/6283830246639"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-xs text-navy-500 dark:text-navy-300 hover:text-gold-primary group"
              >
                <div className="h-8 w-8 bg-gold-primary/10 rounded-full flex items-center justify-center shrink-0 border border-gold-primary/15 group-hover:bg-gold-primary/20">
                  <Phone size={14} className="text-gold-primary" />
                </div>
                <div>
                  <span className="block font-semibold">WhatsApp Resmi</span>
                  <span className="text-navy-400 dark:text-navy-400">083830246639</span>
                </div>
              </a>

              {/* Email contact link */}
              <a
                href="mailto:contact@zainistore.com"
                className="flex items-center gap-3 text-xs text-navy-500 dark:text-navy-300 hover:text-gold-primary group"
              >
                <div className="h-8 w-8 bg-gold-primary/10 rounded-full flex items-center justify-center shrink-0 border border-gold-primary/15 group-hover:bg-gold-primary/20">
                  <Mail size={14} className="text-gold-primary" />
                </div>
                <div>
                  <span className="block font-semibold">Alamat Email</span>
                  <span className="text-navy-400 dark:text-navy-400">contact@zainistore.com</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright line container */}
        <div className="mt-12 pt-8 border-t border-navy-800/10 dark:border-navy-900/60 flex flex-col sm:flex-row justify-between items-center text-center gap-4 text-[10px] text-navy-400 font-mono tracking-wider">
          <span>
            © {new Date().getFullYear()} ZAINI STORE. ALL RIGHTS RESERVED.
          </span>
          <div className="flex gap-4">
            <span>INDONESIA DIGITAL ACCELERATOR</span>
            <span className="hidden sm:inline">|</span>
            <span>PROUDLY MADE WITH WEB CRAFTS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
