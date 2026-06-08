import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, ArrowUp, Flame, X, Percent, BadgeAlert } from "lucide-react";

interface FloatingControlsProps {
  onOrderClick: () => void;
  onWhatsAppClick: () => void;
  darkMode: boolean;
}

export default function FloatingControls({ onOrderClick, onWhatsAppClick, darkMode }: FloatingControlsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isPromoOpen, setIsPromoOpen] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* 1. FLOATING PROMO CARD (Bottom Left - COLLAPSIBLE) */}
      <AnimatePresence>
        {isPromoOpen ? (
          <motion.div
            initial={{ opacity: 0, x: -100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -100, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 60 }}
            className="fixed bottom-6 left-6 z-30 max-w-[280px] xs:max-w-[320px] rounded-2xl bg-navy-950 border-2 border-gold-primary p-4 shadow-2xl overflow-hidden text-left"
          >
            {/* Top Close */}
            <button
              onClick={() => setIsPromoOpen(false)}
              className="absolute top-2 right-2 p-1 rounded-full text-navy-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close Promo"
            >
              <X size={14} />
            </button>

            {/* Glowing Accent Ring behind icon */}
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-gold-primary/10 rounded-full blur-xl pointer-events-none" />

            <div className="space-y-3">
              <div className="flex items-center space-x-1.5 text-red-500 font-extrabold text-xs tracking-wider animate-pulse uppercase">
                <Flame size={14} className="animate-bounce" />
                <span>PROMO TERBATAS</span>
              </div>
              
              <div className="space-y-1">
                <h4 className="font-display font-medium text-[10px] text-navy-300 uppercase tracking-widest">
                  JASA PEMBUATAN WEB
                </h4>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl font-display font-black text-white">
                    Rp 200.000
                  </span>
                  <span className="text-[10px] text-navy-400 font-semibold line-through">
                    Rp 999.000
                  </span>
                </div>
              </div>

              {/* Direct Booking Link Button */}
              <button
                onClick={onOrderClick}
                className="w-full py-2 bg-gradient-to-r from-gold-primary via-gold-bright to-gold-primary text-navy-950 text-xs font-black rounded-lg uppercase tracking-wider text-center block shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
              >
                Pesan Sekarang
              </button>
            </div>
          </motion.div>
        ) : (
          /* Re-open Button if closed */
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setIsPromoOpen(true)}
            className="fixed bottom-6 left-6 z-30 h-10 w-10 rounded-full bg-gold-primary text-navy-950 shadow-2xl flex items-center justify-center cursor-pointer border-2 border-navy-950 hover:bg-gold-bright transition-transform duration-200 active:scale-95"
            title="Klik untuk lihat promo"
          >
            <Percent size={18} className="animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 2. FLOATING WHATSAPP BUTTON (Bottom Right - EXTRA PULSING) */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-center gap-3">
        {/* 3. SCROLL TO TOP BUTTON (Visible on Scroll) */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              onClick={scrollToTop}
              className={`p-3 rounded-full shadow-lg border transition-all hover:-translate-y-1 active:scale-95 cursor-pointer ${
                darkMode
                  ? "bg-navy-900 border-navy-800 text-gold-primary hover:bg-navy-800"
                  : "bg-white border-gray-200 text-navy-800 hover:bg-gray-100 shadow-gray-200"
              }`}
              title="Scroll ke Atas"
              aria-label="Scroll ke Atas"
            >
              <ArrowUp size={16} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Pulsating Ring WhatsApp trigger */}
        <div className="relative group/wa">
          {/* Inner pulse waves */}
          <span className="absolute -inset-2 rounded-full bg-green-500/20 animate-ping pointer-events-none" />
          <span className="absolute -inset-1 rounded-full bg-green-500/30 animate-pulse-glow pointer-events-none" />

          {/* Core Green WhatsApp trigger button */}
          <button
            onClick={onWhatsAppClick}
            className="relative h-14 w-14 rounded-full bg-gradient-to-tr from-green-500 via-green-400 to-emerald-500 text-white shadow-2xl border-2 border-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
            title="Hubungi kami di WhatsApp"
            aria-label="Hubungi kami di WhatsApp"
          >
            <MessageCircle size={28} className="fill-white/10 group-hover/wa:rotate-12 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </>
  );
}
