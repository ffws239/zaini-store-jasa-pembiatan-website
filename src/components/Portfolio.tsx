import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, X, Laptop, Smartphone, Eye, Sparkles, CheckCircle, Award } from "lucide-react";
import { PortfolioItem } from "../types";

interface PortfolioProps {
  darkMode: boolean;
}

export default function Portfolio({ darkMode }: PortfolioProps) {
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");

  const portfolioItems: PortfolioItem[] = [
    {
      id: "shop",
      title: "Website Toko Online",
      category: "E-Commerce",
      description: "Toko ritel fashion digital modern dengan integrasi keranjang, checkout WhatsApp otomatis, katalog dinamis, dan filter produk mulus.",
      image: "https://images.unsplash.com/photo-1472851294608-062f824d296e?q=80&w=600&auto=format&fit=crop",
      mockUrl: "Demo Toko Online",
      tech: ["React", "Tailwind CSS", "WhatsApp Checkout API"],
    },
    {
      id: "travel",
      title: "Website Travel",
      category: "Tour & Wisata",
      description: "Platform agen wisata alam premium, memajang paket pariwisata Nusantara terlengkap, galeri foto petualangan, dan booking instan.",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=600&auto=format&fit=crop",
      mockUrl: "Demo Agen Travel",
      tech: ["Responsive Gallery", "Animated Destiny Grid", "Interactive Forms"],
    },
    {
      id: "school",
      title: "Website Sekolah",
      category: "Institusi Pendidikan",
      description: "Situs portal pendidikan modern untuk Sekolah Menengah, menyajikan berita terkini kurikulum akademis, data pengajar, dan PPBD online.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600&auto=format&fit=crop",
      mockUrl: "Demo Portal Pendidikan Sekolah",
      tech: ["Sistem Pengumuman", "Database Guru", "Unduh Materi Kursus"],
    },
    {
      id: "comprof",
      title: "Website Company Profile",
      category: "Korporasi Bisnis",
      description: "Presentasi korporat premium untuk firma logistik dan teknologi, memamerkan portofolio klien raksasa, profil direksi, dan visi digital.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop",
      mockUrl: "Demo Company Profile Bisnis",
      tech: ["Clean Typography", "Interactive Visi-Misi Accordions", "SEO Meta Setup"],
    },
    {
      id: "umkm",
      title: "Website UMKM",
      category: "Katalog Lokal",
      description: "Halaman pameran bagi UMKM pembuat roti artisan lokal, menampilkan menu andalan, peta jangkauan kurir, dan tombol direct order.",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop",
      mockUrl: "Demo Website UMKM",
      tech: ["Compact Menu List", "Direct Delivery Callout", "WhatsApp Integration"],
    },
    {
      id: "landing",
      title: "Website Landing Page",
      category: "Pemasaran Produk",
      description: "Landing page penjualan satu halaman yang dioptimasi ketat untuk penjualan minuman kopi botol dingin organik dengan konversi melesat.",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop",
      mockUrl: "Demo Product Campaign Web",
      tech: ["Visual Split Layout", "Call-to-Action Buttons", "Hero Video Placeholder"],
    },
  ];

  // Simulated Live Preview rendering engine to avoid external tabs constraints
  const renderSimulatedPreviewContent = (item: PortfolioItem) => {
    switch (item.id) {
      case "shop":
        return (
          <div className="text-left font-sans p-6 bg-slate-900 text-white min-h-[400px] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                <span className="font-display font-extrabold text-gold-primary tracking-wider">PASARRAYA CO.</span>
                <span className="text-xs text-slate-400">🛒 Keranjang (2)</span>
              </div>
              <div className="mt-6 space-y-4">
                <h3 className="font-display text-xl font-bold">Koleksi Jaket Denim Premium</h3>
                <p className="text-xs text-slate-300">Style klasik, material 100% katun murni tebal, awet bertahan lintas generasi.</p>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-slate-800 p-3 rounded-lg border border-slate-700">
                    <div className="w-full h-24 bg-slate-700 rounded-md mb-2 overflow-hidden flex items-center justify-center text-xs text-slate-400">Denim Jacket Blue</div>
                    <span className="text-xs block font-bold">Blue Denim Classic</span>
                    <span className="text-xs text-gold-primary">Rp 299.000</span>
                  </div>
                  <div className="bg-slate-800 p-3 rounded-lg border border-slate-700">
                    <div className="w-full h-24 bg-slate-700 rounded-md mb-2 overflow-hidden flex items-center justify-center text-xs text-slate-400">Denim Jacket Black</div>
                    <span className="text-xs block font-bold">Midnight Black</span>
                    <span className="text-xs text-gold-primary">Rp 349.000</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800 flex gap-2">
              <button className="w-full py-2 bg-gold-primary text-slate-950 font-bold text-xs uppercase rounded-md">Checkout Melalui WhatsApp</button>
            </div>
          </div>
        );
      case "travel":
        return (
          <div className="text-left font-sans p-6 bg-teal-950 text-white min-h-[400px] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-teal-800">
                <span className="font-display font-extrabold text-teal-400 tracking-wider">JELAJAH KHATULISTIWA</span>
                <span className="text-[10px] bg-teal-800 text-teal-200 px-2 py-0.5 rounded-full">Explore Nature</span>
              </div>
              <div className="mt-6 space-y-4">
                <h3 className="font-display text-lg font-bold">Eksplorasi Labuan Bajo 3D2N</h3>
                <p className="text-xs text-teal-200">Saksikan langsung keanggunan kadal raksasa purba Komodo dan nikmati senja ajaib di Bukit Amelia.</p>
                <div className="p-3.5 bg-teal-900/60 rounded-md space-y-2 border border-teal-850">
                  <span className="text-xs font-bold text-gold-primary block">Paket Sailing Phinisi VIP</span>
                  <span className="text-xs block text-slate-300">✓ Kamar AC Utama Mandi Dalam | ✓ Chef Kapal Handal | ✓ Alat Snorkeling Lengkap</span>
                </div>
              </div>
            </div>
            <button className="w-full py-2 bg-teal-400 text-teal-950 font-bold text-xs uppercase rounded-md mt-6">Kirim Inquiry via WhatsApp</button>
          </div>
        );
      case "school":
        return (
          <div className="text-left font-sans p-6 bg-slate-100 text-slate-900 min-h-[400px] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-300">
                <span className="font-display font-extrabold text-blue-900 tracking-wider">SMA AKRAB CENDEKIA</span>
                <span className="text-[10px] bg-blue-100 text-blue-800 px-2.5 py-1 rounded-md font-bold">AKREDITASI A</span>
              </div>
              <div className="mt-6 space-y-4">
                <h3 className="font-display text-lg font-extrabold text-slate-950">Penerimaan Peserta Didik Baru (PPDB) 2026/2027</h3>
                <p className="text-xs text-slate-600">Pendaftaran gelombang utama kini resmi dibuka. Mari bergabung melahirkan prestasi cemerlang bersama guru-guru profesional pilihan.</p>
                <div className="space-y-2">
                  <div className="p-2 border-l-4 border-blue-600 bg-white shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 block">Daftar Online</span>
                      <span className="text-xs font-bold text-slate-800">Isi Formulir Portal PPDB</span>
                    </div>
                    <span className="text-xs font-bold text-blue-600">Buka →</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 text-[10px] text-slate-400 text-center border-t pt-4">© 2026 SMA Akrab Cendekia. Terintegrasi dengan kementerian pendidikan nasional.</div>
          </div>
        );
      case "comprof":
        return (
          <div className="text-left font-sans p-6 bg-zinc-950 text-white min-h-[400px] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-zinc-850">
                <span className="font-display font-extrabold text-zinc-200 tracking-widest uppercase">SINERGI TEKNO UTAMA</span>
                <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
              </div>
              <div className="mt-8 space-y-4">
                <h3 className="font-display text-xl font-bold tracking-tight">Menghubungkan Solusi Digital Untuk Kemandirian Industri</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">Kami bermitra aktif bersama korporat multipilar merancang arsitektur cloud terdistribusi, automasi data besar, dan integrasi kecerdasan buatan aman.</p>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="border-l-2 border-gold-primary pl-3">
                    <span className="text-lg font-bold block">150+</span>
                    <span className="text-[10px] text-zinc-500 uppercase font-mono">Proyek Selesai</span>
                  </div>
                  <div className="border-l-2 border-gold-primary pl-3">
                    <span className="text-lg font-bold block">99.9%</span>
                    <span className="text-[10px] text-zinc-500 uppercase font-mono">SLA Operasional</span>
                  </div>
                </div>
              </div>
            </div>
            <button className="w-full py-2 bg-white text-black font-semibold text-xs uppercase rounded-md tracking-wider mt-6">Pelajari Proposal Bisnis</button>
          </div>
        );
      case "umkm":
        return (
          <div className="text-left font-sans p-6 bg-stone-900 text-stone-100 min-h-[400px] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-stone-850">
                <span className="font-display font-extrabold text-amber-500 tracking-wider">WARUNG KOPI NUSANTARA</span>
                <span className="text-xs text-stone-400">☕ Freshly Roasted</span>
              </div>
              <div className="mt-6 space-y-4">
                <h3 className="font-display text-lg font-semibold text-stone-100">Cita Rasa Kopi Nusantara Asli</h3>
                <p className="text-xs text-stone-400">Dipetik manual dari dataran tinggi vulkanis lereng Gunung Gede, disangrai teliti khusus oleh barista kami.</p>
                <div className="space-y-2.5 pt-2">
                  <div className="flex justify-between items-center text-xs pb-1 border-b border-stone-800">
                    <span>Espresso Signature Double Shot</span>
                    <span className="font-bold text-amber-400">Rp 18.000</span>
                  </div>
                  <div className="flex justify-between items-center text-xs pb-1 border-b border-stone-800">
                    <span>Kopi Susu Aren Melimpah</span>
                    <span className="font-bold text-amber-400">Rp 20.000</span>
                  </div>
                </div>
              </div>
            </div>
            <button className="w-full py-2 bg-amber-500 text-stone-950 font-bold text-xs uppercase rounded-md mt-6">Order via WA (Toko Gede)</button>
          </div>
        );
      case "landing":
        return (
          <div className="text-left font-sans p-6 bg-red-950 text-white min-h-[400px] flex flex-col justify-between">
            <div>
              <div className="text-center pb-4 border-b border-red-900">
                <span className="font-display font-black text-lg text-red-500 tracking-wide">NUTRIBOOST® ENERGY</span>
              </div>
              <div className="mt-8 space-y-4 text-center">
                <h3 className="font-display text-2xl font-black italic tracking-tighter text-yellow-400">LEDAKAN ENERGI SETIAP TETES!</h3>
                <p className="text-xs text-red-100 max-w-sm mx-auto">Dirancang presisi tanpa kandungan gula buatan berlebih demi kesehatan prima & fokus performa olahraga legendaris.</p>
                <div className="bg-red-900/50 p-4 rounded-xl border border-red-800 max-w-xs mx-auto">
                  <span className="text-xs font-mono tracking-widest uppercase text-yellow-300 block mb-1">PROMO TERBATAS</span>
                  <span className="text-sm font-black text-white">Buy 1 Get 1 Free | Rp 15.000 saja</span>
                </div>
              </div>
            </div>
            <button className="w-full py-2.5 bg-yellow-400 text-red-950 font-black text-xs uppercase rounded-xl tracking-widest mt-6">AMBIL PROMO COLD-DRINK</button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section
      id="portofolio"
      className={`py-20 lg:py-28 transition-colors duration-300 ${
        darkMode ? "bg-navy-900/40 text-white" : "bg-white text-navy-900"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-bold tracking-[0.2em] text-gold-primary uppercase"
          >
            Galeri Portofolio
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight"
          >
            Karya Terbaik Yang Menghasilkan Dampak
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
            Lihat langsung demonstrasi visual layout berkinerja tinggi dari paket yang kami tawarkan. Klik tombol pratinjau untuk mencoba interaksinya!
          </motion.p>
        </div>

        {/* Portfolio Showcase Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {portfolioItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`group rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
                darkMode ? "bg-navy-900 border-navy-800" : "bg-gray-50 border-gray-200"
              }`}
            >
              <div>
                {/* Visual Image Container with Hover Overlay zoom effect */}
                <div className="relative h-48 overflow-hidden bg-navy-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                  
                  {/* Category Tag Header overlay */}
                  <span className="absolute top-4 left-4 bg-navy-950/90 border border-gold-primary/30 text-[10px] font-bold tracking-widest text-gold-primary uppercase px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>

                {/* Listing Core Information */}
                <div className="p-6 space-y-3 text-left">
                  <h3 className="font-display text-lg font-bold text-navy-950 dark:text-white group-hover:text-gold-primary transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-xs text-navy-500 dark:text-navy-300 leading-relaxed font-light">
                    {item.description}
                  </p>

                  {/* Technical tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.tech.map((t, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono tracking-wide px-2 py-0.5 rounded-md bg-gold-primary/10 border border-gold-primary/15 text-gold-primary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interaction Buttons Bar */}
              <div className="px-6 pb-6 pt-3">
                <button
                  onClick={() => {
                    setPreviewDevice("desktop");
                    setActiveItem(item);
                  }}
                  className="w-full py-3 rounded-xl font-display text-xs font-bold uppercase tracking-widest cursor-pointer text-navy-950 bg-linear-to-r from-gold-primary via-gold-bright to-gold-primary shadow-md hover:shadow-lg hover:scale-[1.01] transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Eye size={14} />
                  Pratinjau Live Demo
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modern Interactive Showcase Device Simulator Modal */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border transition-all duration-300 flex flex-col ${
                darkMode ? "bg-navy-900 border-navy-800" : "bg-white border-gray-200"
              }`}
            >
              {/* Simulator Header Control bar */}
              <div className="px-6 py-4 border-b border-navy-800/10 dark:border-navy-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-gold-primary uppercase font-bold">
                    DEMO SIMULATION SCREEN
                  </span>
                  <h3 className="font-display font-bold text-navy-950 dark:text-white">
                    {activeItem.title} - {activeItem.category}
                  </h3>
                </div>

                {/* Device Selector Controls */}
                <div className="flex items-center space-x-2 bg-navy-950/20 dark:bg-navy-950/50 p-1 rounded-xl border border-navy-800/10 dark:border-navy-800">
                  <button
                    onClick={() => setPreviewDevice("desktop")}
                    className={`p-2 rounded-lg transition-all ${
                      previewDevice === "desktop"
                        ? "bg-gold-primary text-navy-950 font-bold"
                        : "text-navy-400 hover:text-gold-primary"
                    }`}
                    title="Desktop View"
                  >
                    <Laptop size={16} />
                  </button>
                  <button
                    onClick={() => setPreviewDevice("mobile")}
                    className={`p-2 rounded-lg transition-all ${
                      previewDevice === "mobile"
                        ? "bg-gold-primary text-navy-950 font-bold"
                        : "text-navy-400 hover:text-gold-primary"
                    }`}
                    title="Mobile View"
                  >
                    <Smartphone size={16} />
                  </button>
                </div>

                {/* Close modal */}
                <button
                  onClick={() => setActiveItem(null)}
                  className="p-2 text-navy-500 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Simulator view pane */}
              <div className="bg-navy-950/50 p-6 flex justify-center items-center overflow-auto min-h-[480px]">
                {/* Simulated frame depending on choice */}
                <motion.div
                  layout
                  className={`transition-all duration-300 relative shadow-2xl ${
                    previewDevice === "desktop"
                      ? "w-full rounded-2xl border border-navy-800"
                      : "w-[300px] rounded-3xl border-4 border-navy-950 h-[560px] flex flex-col"
                  } overflow-hidden bg-navy-950`}
                >
                  {/* Browser top-bar inside desktop frame representation */}
                  {previewDevice === "desktop" ? (
                    <div className="flex items-center space-x-1 px-4 py-2 bg-navy-950 border-b border-navy-900">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      <div className="text-[9px] text-navy-400 bg-navy-900 border border-navy-850 px-4 py-0.5 rounded mx-auto font-mono">
                        zainistore.cloud/{activeItem.id}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-navy-950 h-5 flex items-center justify-center border-b border-navy-900">
                      <span className="w-12 h-1 bg-navy-800 rounded-full" />
                    </div>
                  )}

                  {/* Body Content simulator renderer */}
                  <div className="overflow-y-auto max-h-[460px] scrollbar-thin">
                    {renderSimulatedPreviewContent(activeItem)}
                  </div>
                </motion.div>
              </div>

              {/* Simulator Action banner footer */}
              <div className="p-4 bg-gold-primary/10 border-t border-gold-primary/20 flex flex-col sm:flex-row gap-4 justify-between items-center px-6">
                <div className="flex items-center space-x-2 text-left">
                  <Award className="text-gold-primary shrink-0" size={18} />
                  <p className="text-xs text-navy-600 dark:text-navy-300 leading-tight">
                    Website di atas fully responsive dan sudah termasuk <b>Gratis Hosting + Setup</b> dari Zaini Store.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveItem(null);
                    // Scroll to order form
                    const target = document.querySelector("#kontak");
                    if (target) {
                      target.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                  className="bg-gold-primary hover:bg-gold-bright text-navy-950 text-xs uppercase font-extrabold px-6 py-2.5 rounded-xl transition-all"
                >
                  Pesan Seperti Ini Sekarang
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
