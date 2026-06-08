import { motion } from "motion/react";
import * as Lucide from "lucide-react";
import { ServiceItem } from "../types";

interface ServicesProps {
  onServiceSelect: (serviceName: string) => void;
  darkMode: boolean;
}

export default function Services({ onServiceSelect, darkMode }: ServicesProps) {
  const services: ServiceItem[] = [
    {
      id: "umkm",
      title: "Website UMKM",
      description: "Tingkatkan kredibilitas UMKM dan jangkau pasar lebih luas dengan website katalog usaha yang profesional, informatif, dan mudah dikelola.",
      iconName: "Store",
    },
    {
      id: "toko-online",
      title: "Website Toko Online",
      description: "Sistem e-commerce mandiri lengkap dengan keranjang belanja, integrasi WhatsApp langsung, katalog rapi, dan display produk mewah.",
      iconName: "ShoppingBag",
    },
    {
      id: "sekolah",
      title: "Website Sekolah",
      description: "Portal resmi instansi pendidikan, sekolah, atau yayasan lengkap dengan profil, berita kegiatan, materi ajar, dan informasi pengumuman terstruktur.",
      iconName: "GraduationCap",
    },
    {
      id: "travel",
      title: "Website Travel",
      description: "Website modern untuk agen tour & travel demi menampilkan aneka paket wisata, form pemesanan tiket, galeri destinasi, dan detail fasilitas.",
      iconName: "Compass",
    },
    {
      id: "company-profile",
      title: "Website Company Profile",
      description: "Presentasi mewah profil perusahaan, jajaran visi-misi, pameran layanan inti, tim handal, serta formulir kontak bisnis eksklusif.",
      iconName: "Briefcase",
    },
    {
      id: "landing-page",
      title: "Landing Page Produk",
      description: "Halaman penawaran khusus satu produk super terfokus (single-page) dengan tata letak tinggi konversi dan tombol checkout langsung.",
      iconName: "Target",
    },
    {
      id: "personal",
      title: "Website Personal",
      description: "Website eksklusif untuk mendokumentasikan pemikiran pribadi, blog, opini ahli, jurnalisme hobi, atau branding digital individu.",
      iconName: "User",
    },
    {
      id: "portfolio",
      title: "Website Portofolio",
      description: "Galeri display modern untuk freelancer, fotografer, pengembang perangkat lunak, desainer, atau seniman guna menarik klien baru.",
      iconName: "FolderGit2",
    },
    {
      id: "custom",
      title: "Website Custom",
      description: "Punya ide platform khusus? Kami rancang bangun sistem aplikasi web unik sesuai alur fungsional spesifik bisnis Anda.",
      iconName: "Code2",
    },
  ];

  // Helper to render Lucide icons dynamically from key strings
  const renderIcon = (iconName: string) => {
    const IconComponent = (Lucide as any)[iconName] || Lucide.Globe;
    return <IconComponent className="w-6 h-6 text-gold-primary" />;
  };

  return (
    <section
      id="layanan"
      className={`py-20 lg:py-28 transition-colors duration-300 ${
        darkMode ? "bg-navy-950 text-white" : "bg-gray-50 text-navy-900"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-bold tracking-[0.2em] text-gold-primary uppercase"
          >
            Layanan Kami
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight"
          >
            Pilihan Solusi Website Terbaik Untuk Anda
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
            className="text-sm sm:text-base text-navy-600 dark:text-navy-200 mt-2 font-light"
          >
            Pilih dan sesuaikan jenis website ideal Anda dengan rancangan antarmuka premium, siap pakai, dan berperforma maksimal.
          </motion.p>
        </div>

        {/* Services Layout Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`rounded-2xl p-6 transition-all duration-300 border hover:shadow-xl relative flex flex-col justify-between ${
                darkMode
                  ? "bg-navy-900/60 border-navy-800 hover:border-gold-primary/40 text-left hover:bg-navy-900"
                  : "bg-white border-gray-150 hover:border-gold-primary/30 text-left hover:shadow-gray-200"
              }`}
            >
              <div>
                {/* Dynamic Icon Container */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-primary/10 border border-gold-primary/20 mb-5">
                  {renderIcon(service.iconName)}
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-bold mb-2 tracking-wide text-navy-950 dark:text-white">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-navy-500 dark:text-navy-300 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Booking CTA Button per Card */}
              <button
                onClick={() => onServiceSelect(service.title)}
                className={`w-full py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 border ${
                  darkMode
                    ? "bg-navy-950 hover:bg-linear-to-r hover:from-gold-primary hover:to-gold-bright hover:text-navy-950 border-gold-primary/30 text-gold-primary"
                    : "bg-gray-50 hover:bg-linear-to-r hover:from-gold-primary hover:to-gold-bright hover:text-navy-950 border-navy-200 hover:border-gold-primary text-navy-800"
                }`}
              >
                Pesan {service.title.replace("Website ", "")}
                <Lucide.ArrowRight size={12} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
