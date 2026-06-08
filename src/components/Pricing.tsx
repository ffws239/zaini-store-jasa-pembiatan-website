import { motion } from "motion/react";
import { Check, ShieldCheck, Sparkles, AlertCircle, HelpCircle } from "lucide-react";

interface PricingProps {
  onOrderClick: () => void;
  darkMode: boolean;
}

export default function Pricing({ onOrderClick, darkMode }: PricingProps) {
  const features = [
    "Website Responsif Penuh (HP, Tablet, PC)",
    "Desain Modern, Mewah & Premium",
    "Setup Hosting Instan & Gratis",
    "Bantuan Setup Domain Kustom (ID, COM, dll)",
    "SEO Dasar (Meta Tags & Google Index Setup)",
    "Formulir Kontak Aktif (Kirim Detail)",
    "Tombol WhatsApp Aktif & Auto-format Chat",
    "Gratis Konsultasi & Support Teknis Mulus",
  ];

  return (
    <section
      id="harga"
      className={`py-20 lg:py-28 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? "bg-navy-950 text-white" : "bg-gray-50 text-navy-900"
      }`}
    >
      {/* Decorative Blur Spheres for Pricing Hero Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-bold tracking-[0.2em] text-gold-primary uppercase"
          >
            Investasi Bisnis Anda
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl font-extrabold tracking-tight"
          >
            Satu Harga Transparan Tanpa Kejutan
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-gold-primary mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.7 }}
            viewport={{ once: true }}
            className="text-sm text-navy-600 dark:text-navy-300 max-w-xl mx-auto"
          >
            Dapatkan website berfitur lengkap kelas dunia dengan penawaran promo paling spektakuler tahun ini.
          </motion.p>
        </div>

        {/* Center Premium Pricing Card */}
        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 50, delay: 0.1 }}
            className={`rounded-3xl border-2 relative overflow-hidden shadow-2xl transition-all duration-300 ${
              darkMode
                ? "bg-navy-900/80 border-gold-primary/40 text-left"
                : "bg-white border-gold-primary/30 text-left"
            }`}
          >
            {/* Top Ribbon Badge */}
            <div className="absolute top-0 right-0">
              <div className="gold-gradient-bg text-navy-950 text-[10px] font-black uppercase tracking-widest px-6 py-1.5 rotate-45 translate-x-8 translate-y-4 shadow-sm">
                BEST SELLER
              </div>
            </div>

            {/* Price Header Panel */}
            <div className="p-8 sm:p-10 border-b border-navy-800/10 dark:border-navy-800 relative bg-navy-950/20">
              <div className="flex items-center space-x-2 text-gold-primary mb-3">
                <Sparkles size={16} className="animate-spin" style={{ animationDuration: "3s" }} />
                <span className="text-xs uppercase font-extrabold tracking-wider font-display">
                  PAKET WEBSITE PREMIUM LENGKAP
                </span>
              </div>
              
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-display font-black tracking-tight text-navy-950 dark:text-white">
                  Rp 200.000
                </span>
                <span className="text-xs font-semibold text-navy-500 dark:text-navy-400">
                  / Sekali bayar
                </span>
              </div>
              
              <p className="mt-4 text-xs text-navy-500 dark:text-navy-300 hover:text-gold-primary leading-relaxed font-light">
                Paket all-in-one yang dirancang untuk memperkuat profil digital, UMKM, toko penjualan, atau landing page promosi Anda seketika.
              </p>
            </div>

            {/* List of Perks and Features Check */}
            <div className="p-8 sm:p-10 space-y-6">
              <h4 className="text-xs uppercase tracking-widest font-bold text-navy-400 dark:text-navy-400">
                Fitur Premium Termasuk:
              </h4>

              <div className="grid sm:grid-cols-1 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="h-5 w-5 bg-gold-primary/10 rounded-full border border-gold-primary/25 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} className="text-gold-primary" />
                    </div>
                    <span className="text-sm font-medium text-navy-800 dark:text-navy-200">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Button CTA */}
              <div className="pt-6 border-t border-navy-800/10 dark:border-navy-800">
                <button
                  onClick={onOrderClick}
                  className="w-full py-4 rounded-xl font-display text-sm font-bold tracking-wider uppercase bg-gradient-to-r from-gold-primary via-gold-bright to-gold-primary text-navy-950 shadow-xl hover:shadow-gold-primary/25 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck size={18} />
                  Ambil Promo & Pesan Sekarang
                </button>
                <div className="flex items-center justify-center gap-1.5 mt-3 text-[10px] font-mono text-navy-400 text-center uppercase">
                  <span>SSL Terenkripsi Mulus</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-primary inline-block" />
                  <span>Jaminan Respons Cepat</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
