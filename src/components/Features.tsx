import { motion } from "motion/react";
import { Palette, Smartphone, Zap, Search, LifeBuoy, PiggyBank, BadgeCheck } from "lucide-react";

interface FeaturesProps {
  darkMode: boolean;
}

export default function Features({ darkMode }: FeaturesProps) {
  const features = [
    {
      title: "Desain Profesional",
      description: "Tampilan eksklusif, elegan, orisinal, dan disesuaikan secara khusus dengan branding unik perusahaan Anda.",
      icon: Palette,
    },
    {
      title: "Mobile Friendly",
      description: "Dioptimalkan sempurna untuk diakses lancar di layar HP Android/iOS, tablet, hingga monitor PC widescreen.",
      icon: Smartphone,
    },
    {
      title: "Cepat dan Aman",
      description: "Kode yang dioptimasi ketat untuk kecepatan loading kilat serta konfigurasi keamanan SSL terenkripsi.",
      icon: Zap,
    },
    {
      title: "SEO Friendly",
      description: "Penerapan kaidah indeks dasar mesin pencari (Meta tags, sitemap, alt-text) agar bisnis cepat nangkring di Google.",
      icon: Search,
    },
    {
      title: "Support Gratis",
      description: "Konsultasi dan bantuan teknis gratis pasca-rilis untuk memastikan website tetap berjalan mulus setiap waktu.",
      icon: LifeBuoy,
    },
    {
      title: "Harga Terjangkau",
      description: "Hanya Rp 200.000 saja sudah beres seluruh paket standar tanpa ada biaya tersembunyi yang licik.",
      icon: PiggyBank,
    },
  ];

  return (
    <section
      id="keunggulan"
      className={`py-20 lg:py-28 transition-colors duration-300 ${
        darkMode ? "bg-navy-900/50 text-white" : "bg-white text-navy-900"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Sticky Column Branding */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block text-xs font-bold tracking-[0.2em] text-gold-primary uppercase"
            >
              KEUNGGULAN KAMI
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight"
            >
              Mengapa Memercayakan Pembuatan Web di <span className="gold-gradient-text uppercase">Zaini Store</span>?
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "60px" }}
              viewport={{ once: true }}
              className="h-1 bg-gold-primary rounded-full"
            />
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.7 }}
              viewport={{ once: true }}
              className="text-sm sm:text-base text-navy-600 dark:text-navy-300 font-light leading-relaxed"
            >
              Kami mengawinkan estetika visual tingkat tinggi dengan infrastruktur berkecepatan terbaik untuk melahirkan situs web bernilai konversi tinggi untuk bisnis Anda.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`p-5 rounded-2xl border ${
                darkMode ? "bg-navy-950/60 border-navy-800" : "bg-gray-50 border-gray-150"
              }`}
            >
              <div className="flex gap-3">
                <BadgeCheck className="w-10 h-10 text-gold-primary shrink-0" />
                <div>
                  <h4 className="font-display text-sm font-bold text-navy-950 dark:text-white mb-1">
                    Lebih Dari Sekedar Jasa Desain
                  </h4>
                  <p className="text-xs text-navy-500 dark:text-navy-300">
                    Kami mendalami target industri Anda demi memastikan setiap sudut tata letak bekerja maksimal mendongkrak penjualan bisnis Anda secara berkelanjutan.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Bento-like Grid Column */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`p-5 rounded-xl border group transition-all duration-300 text-left ${
                  darkMode
                    ? "bg-navy-900 border-navy-800 hover:border-gold-primary/30"
                    : "bg-gray-50 border-gray-150 hover:bg-white hover:shadow-lg hover:shadow-gray-200"
                }`}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2.5 rounded-lg bg-gold-primary/15 border border-gold-primary/20 text-gold-primary transform transition-transform group-hover:scale-110">
                    <feature.icon size={18} />
                  </div>
                  <h3 className="font-display text-sm font-bold text-navy-950 dark:text-white">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-xs text-navy-500 dark:text-navy-300 leading-relaxed font-light">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
