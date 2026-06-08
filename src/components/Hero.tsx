import { motion } from "motion/react";
import { ArrowRight, MessageCircle, Sparkles, Laptop, Smartphone, Flame, ShieldCheck, Zap } from "lucide-react";

interface HeroProps {
  onOrderClick: () => void;
  onWhatsAppClick: () => void;
}

export default function Hero({ onOrderClick, onWhatsAppClick }: HeroProps) {
  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white"
    >
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-gold-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-navy-500/10 rounded-full blur-3xl pointer-events-none" />
      {/* Tech Grid Backdrop Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,17,26,0.9))] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Interactive Column (Text Copy) */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
          {/* Tag Header */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex self-start items-center space-x-2 bg-navy-900/80 border border-gold-primary/30 px-4 py-1.5 rounded-full"
          >
            <Sparkles size={14} className="text-gold-primary animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-gold-primary flex items-center gap-1">
              PROMO SPESIAL <Flame size={12} className="text-red-500 animate-bounce" /> Rp 200.000 saja
            </span>
          </motion.div>

          {/* Main Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none"
          >
            Jasa Pembuatan <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-primary via-gold-bright to-gold-primary">
              Website Profesional
            </span>
          </motion.h1>

          {/* Core Descriptive Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg text-navy-200 font-sans max-w-2xl leading-relaxed font-light"
          >
            Website modern, super cepat, responsive penuh di semua perangkat, dan siap membantu bisnis Anda tumbuh pesat dengan ranking SEO prima.
          </motion.p>

          {/* Quick Features Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2"
          >
            {[
              { icon: Zap, text: "Loading Cepat" },
              { icon: ShieldCheck, text: "Aman & Responsif" },
              { icon: Laptop, text: "SEO Teroptimasi" },
            ].map((f, i) => (
              <div key={i} className="flex items-center space-x-2 bg-navy-900/40 p-2.5 rounded-lg border border-navy-800">
                <f.icon size={16} className="text-gold-primary shrink-0" />
                <span className="text-xs font-medium text-navy-100">{f.text}</span>
              </div>
            ))}
          </motion.div>

          {/* Call to Actions Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            {/* Primary Order Button */}
            <button
              onClick={onOrderClick}
              className="px-8 py-4 rounded-xl text-sm font-bold tracking-wider uppercase text-navy-950 bg-gradient-to-r from-gold-primary via-gold-bright to-gold-primary shadow-xl hover:shadow-gold-primary/20 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              Pesan Website Sekarang
              <ArrowRight size={18} />
            </button>

            {/* Secondary WhatsApp Button */}
            <button
              onClick={onWhatsAppClick}
              className="px-8 py-4 rounded-xl text-sm font-bold tracking-wider uppercase bg-navy-900/60 hover:bg-navy-900 border border-gold-primary/40 text-gold-primary transition-all duration-300 hover:border-gold-primary hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle size={18} className="text-green-400" />
              Hubungi WhatsApp
            </button>
          </motion.div>
        </div>

        {/* Right Graphic Mockup Column */}
        <div className="lg:col-span-5 relative w-full h-[400px] lg:h-[500px] flex items-center justify-center">
          {/* Radial ambient circle background of image */}
          <div className="absolute w-[350px] h-[350px] bg-gradient-to-tr from-gold-primary/20 to-navy-500/20 rounded-full blur-2xl pointer-events-none" />

          {/* Desktop Web CSS Mockup Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, type: "spring", stiffness: 40 }}
            className="w-full max-w-[420px] rounded-2xl glassmorphism border border-gold-primary/30 shadow-2xl overflow-hidden relative"
          >
            {/* Browser Header Bar */}
            <div className="flex items-center justify-between bg-navy-950 px-4 py-3 border-b border-navy-900">
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
              </div>
              <div className="text-[10px] font-mono text-navy-400 bg-navy-900 px-6 py-0.5 rounded-full border border-navy-800">
                zainistore.com/preview
              </div>
              <div className="w-3" />
            </div>

            {/* Simulated Live Interface inside Window */}
            <div className="bg-navy-950 p-5 space-y-4">
              {/* Mockup Banner Grid */}
              <div className="flex justify-between items-center bg-navy-900/80 p-3 rounded-lg border border-navy-800">
                <div className="space-y-1">
                  <div className="w-24 h-2 bg-navy-700 rounded" />
                  <div className="w-16 h-1.5 bg-navy-800 rounded" />
                </div>
                <div className="w-6 h-6 rounded-full bg-gold-primary/20 flex items-center justify-center">
                  <Sparkles size={10} className="text-gold-primary" />
                </div>
              </div>

              {/* Mockup Sections represent layouts */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-navy-900/60 p-3 rounded-lg border border-navy-800/80 space-y-2">
                  <div className="w-6 h-6 rounded bg-gold-primary/10 flex items-center justify-center">
                    <Laptop size={12} className="text-gold-primary" />
                  </div>
                  <div className="w-16 h-2 bg-navy-200 rounded" />
                  <div className="w-12 h-1.5 bg-navy-750 rounded" />
                </div>
                <div className="bg-navy-900/60 p-3 rounded-lg border border-navy-800/80 space-y-2">
                  <div className="w-6 h-6 rounded bg-gold-primary/10 flex items-center justify-center">
                    <Smartphone size={12} className="text-gold-primary" />
                  </div>
                  <div className="w-20 h-2 bg-navy-200 rounded" />
                  <div className="w-14 h-1.5 bg-navy-750 rounded" />
                </div>
              </div>

              {/* Static visual layout representation representing statistics */}
              <div className="bg-navy-900/80 p-3.5 rounded-lg border border-gold-primary/15 relative overflow-hidden">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-mono text-navy-300">WEBSITE VISITS SPEED</span>
                  <span className="text-[10px] font-mono font-bold text-green-400">99.8%</span>
                </div>
                <div className="w-full bg-navy-850 h-2 rounded-full overflow-hidden">
                  <div className="w-[98%] bg-gradient-to-r from-gold-primary to-green-400 h-full rounded-full" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mini Floating smartphone mockup intersecting to demonstrate multi-device responsiveness */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="absolute right-2 bottom-4 w-[110px] sm:w-[130px] rounded-2xl glassmorphism border-2 border-gold-primary/40 shadow-xl overflow-hidden pointer-events-none"
          >
            {/* Phone Speaker & Camera line */}
            <div className="bg-navy-950 h-4 flex items-center justify-center border-b border-navy-900">
              <span className="w-6 h-1 rounded-full bg-navy-800" />
            </div>
            {/* Screen content */}
            <div className="bg-navy-950 p-2.5 space-y-2">
              <div className="w-10 h-10 rounded-full bg-gold-primary/20 mx-auto flex items-center justify-center">
                <Smartphone size={16} className="text-gold-primary" />
              </div>
              <div className="w-full h-1.5 bg-navy-300 rounded mx-auto" />
              <div className="w-[80%] h-1 bg-navy-600 rounded mx-auto" />
            </div>
          </motion.div>

          {/* Floating dynamic tags to enrich mockup craft */}
          <motion.span
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 right-4 bg-navy-900 border border-gold-primary text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-lg"
          >
            ✓ Gratis Domain
          </motion.span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-16 left-2 bg-navy-900 border border-gold-primary text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-lg"
          >
            ✓ WhatsApp Ready
          </motion.span>
        </div>
      </div>
    </section>
  );
}
