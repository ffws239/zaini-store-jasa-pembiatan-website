import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, MessageSquare, AlertCircle } from "lucide-react";
import { OrderFormValues } from "../types";

interface ContactFormProps {
  selectedWebsiteType: string;
  setSelectedWebsiteType: (value: string) => void;
  darkMode: boolean;
}

export default function ContactForm({ selectedWebsiteType, setSelectedWebsiteType, darkMode }: ContactFormProps) {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [notes, setNotes] = useState("");
  
  const [errors, setErrors] = useState<Partial<OrderFormValues>>({});
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");

  // Clear preselected values if needed or sync notes info
  const websiteTypes = [
    "Website UMKM",
    "Website Toko Online",
    "Website Sekolah",
    "Website Travel",
    "Website Company Profile",
    "Landing Page Produk",
    "Website Personal",
    "Website Portofolio",
    "Website Custom"
  ];

  const triggerToast = (message: string, type: "success" | "error" = "success") => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const validateForm = (): boolean => {
    const newErrors: Partial<OrderFormValues> = {};
    
    if (!name.trim()) {
      newErrors.name = "Nama lengkap wajib diisi";
    }
    
    // Simple Indonesian target WhatsApp validation (e.g. starting with 08 or 62)
    const phoneTrimmed = whatsapp.trim();
    if (!phoneTrimmed) {
      newErrors.whatsapp = "Nomor WhatsApp wajib diisi";
    } else if (!/^(08|628|\+628)[0-9]{8,13}$/.test(phoneTrimmed)) {
      newErrors.whatsapp = "Format nomor WhatsApp tidak valid (contoh: 083830246639)";
    }

    if (!selectedWebsiteType) {
      newErrors.websiteType = "Pilih jenis website Anda";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      triggerToast("Mohon perbaiki isian formulir yang salah.", "error");
      return;
    }

    // Format WhatsApp Message
    const targetPhone = "6283830246639"; // Indonesian target phone number
    const lineBreak = "%0A";
    
    const introText = `Halo Zaini Store, saya tertarik untuk memesan website baru dengan detail berikut:${lineBreak}${lineBreak}`;
    const nameText = `*Nama:* ${name.trim()}${lineBreak}`;
    const waText = `*WhatsApp:* ${whatsapp.trim()}${lineBreak}`;
    const typeText = `*Jenis Website:* ${selectedWebsiteType}${lineBreak}`;
    const notesText = notes.trim() ? `*Keterangan Tambahan:* ${notes.trim()}${lineBreak}` : "";
    const endingText = `${lineBreak}Mohon informasi selanjutnya mengenai proses pengerjaan, terima kasih!`;

    const fullMessage = encodeURIComponent(
      `Halo Zaini Store, saya tertarik untuk memesan website baru dengan detail berikut:\n\n` +
      `*Nama:* ${name.trim()}\n` +
      `*WhatsApp:* ${whatsapp.trim()}\n` +
      `*Jenis Website:* ${selectedWebsiteType}\n` +
      (notes.trim() ? `*Keterangan:* ${notes.trim()}\n` : "") +
      `\nMohon informasi selanjutnya, terima kasih!`
    );

    const waLink = `https://wa.me/${targetPhone}?text=${fullMessage}`;
    
    // Trigger Success
    triggerToast("Memformat pesanan Anda... Anda akan dialihkan ke WhatsApp.", "success");
    
    // Redirect cleanly
    setTimeout(() => {
      window.open(waLink, "_blank", "noopener,noreferrer");
    }, 1500);
  };

  return (
    <section
      id="kontak"
      className={`py-20 lg:py-28 transition-colors duration-300 ${
        darkMode ? "bg-navy-950 text-white" : "bg-gray-150 text-navy-900"
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-bold tracking-[0.2em] text-gold-primary uppercase"
          >
            Pemesanan Instan
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight"
          >
            Formulir Pemesanan Website Anda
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
            Lengkapi formulir di bawah ini. Tombol kirim pesanan otomatis akan meneruskan detail Anda ke WhatsApp resmi kami.
          </motion.p>
        </div>

        {/* Contact Container with Form Card design */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`rounded-3xl p-6 sm:p-10 border shadow-xl relative ${
              darkMode ? "bg-navy-900/60 border-navy-800" : "bg-white border-gray-200"
            }`}
          >
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Name field */}
                <div className="flex flex-col">
                  <label htmlFor="fullname" className="text-xs font-semibold tracking-wider uppercase text-navy-500 dark:text-navy-300 mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    id="fullname"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    placeholder="Masukkan nama lengkap"
                    className={`w-full px-4 py-3 rounded-xl text-sm border bg-navy-950/20 focus:outline-none focus:ring-2 focus:ring-gold-primary/50 transition-all ${
                      errors.name
                        ? "border-red-500 focus:border-red-500"
                        : "border-navy-200 dark:border-navy-800 focus:border-gold-primary"
                    } text-navy-950 dark:text-white`}
                  />
                  {errors.name && (
                    <span className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.name}
                    </span>
                  )}
                </div>

                {/* WhatsApp number field */}
                <div className="flex flex-col">
                  <label htmlFor="wanumber" className="text-xs font-semibold tracking-wider uppercase text-navy-500 dark:text-navy-300 mb-2">
                    Nomor WhatsApp Aktif
                  </label>
                  <input
                    id="wanumber"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => {
                      setWhatsapp(e.target.value);
                      if (errors.whatsapp) setErrors((prev) => ({ ...prev, whatsapp: "" }));
                    }}
                    placeholder="Contoh: 083830246639"
                    className={`w-full px-4 py-3 rounded-xl text-sm border bg-navy-950/20 focus:outline-none focus:ring-2 focus:ring-gold-primary/50 transition-all ${
                      errors.whatsapp
                        ? "border-red-500 focus:border-red-500"
                        : "border-navy-200 dark:border-navy-800 focus:border-gold-primary"
                    } text-navy-950 dark:text-white`}
                  />
                  {errors.whatsapp && (
                    <span className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.whatsapp}
                    </span>
                  )}
                </div>
              </div>

              {/* Website Type Dropdown Selector */}
              <div className="flex flex-col">
                <label htmlFor="websitetype" className="text-xs font-semibold tracking-wider uppercase text-navy-500 dark:text-navy-300 mb-2">
                  Pilih Jenis Website
                </label>
                <select
                  id="websitetype"
                  value={selectedWebsiteType}
                  onChange={(e) => {
                    setSelectedWebsiteType(e.target.value);
                    if (errors.websiteType) setErrors((prev) => ({ ...prev, websiteType: "" }));
                  }}
                  className={`w-full px-4 py-3 rounded-xl text-sm border bg-navy-950/20 focus:outline-none focus:ring-2 focus:ring-gold-primary/50 transition-all ${
                    errors.websiteType
                      ? "border-red-500 focus:border-red-500"
                      : "border-navy-200 dark:border-navy-800 focus:border-gold-primary-40"
                  } text-navy-950 dark:text-white`}
                >
                  <option value="" className="text-navy-900 bg-white dark:bg-navy-900 dark:text-white">-- Pilih Jenis Website --</option>
                  {websiteTypes.map((type) => (
                    <option key={type} value={type} className="text-navy-900 bg-white dark:bg-navy-900 dark:text-white">
                      {type} (Promo Rp 200.000)
                    </option>
                  ))}
                </select>
                {errors.websiteType && (
                  <span className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.websiteType}
                  </span>
                )}
              </div>

              {/* Description Keterangan Textarea */}
              <div className="flex flex-col">
                <label htmlFor="worknotes" className="text-xs font-semibold tracking-wider uppercase text-navy-500 dark:text-navy-300 mb-2">
                  Keterangan Mengenai Website Anda (Opsional)
                </label>
                <textarea
                  id="worknotes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ceritakan gambaran singkat mengenai bisnis Anda, warna yang disukai, atau referensi lainnya."
                  className="w-full px-4 py-3 rounded-xl text-sm border border-navy-200 dark:border-navy-800 bg-navy-950/20 focus:outline-none focus:ring-2 focus:ring-gold-primary/50 focus:border-gold-primary text-navy-950 dark:text-white"
                />
              </div>

              {/* Action Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-display text-sm font-bold tracking-wider uppercase bg-gradient-to-r from-gold-primary via-gold-bright to-gold-primary text-navy-950 shadow-xl hover:shadow-gold-primary/25 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare size={16} />
                  Kirim Pesanan Melalui WhatsApp
                </button>
              </div>
            </form>
          </motion.div>

          {/* Interactive Custom Toast Alert Notification popup */}
          <AnimatePresence>
            {showToast && (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                className={`fixed bottom-24 right-6 z-50 p-4 rounded-xl shadow-2xl border flex items-center gap-3 max-w-sm ${
                  toastType === "success"
                    ? "bg-navy-900 border-gold-primary text-white"
                    : "bg-red-950 border-red-500 text-red-100"
                }`}
              >
                {toastType === "success" ? (
                  <CheckCircle2 className="text-gold-primary shrink-0" size={20} />
                ) : (
                  <AlertCircle className="text-red-400 shrink-0" size={20} />
                )}
                <span className="text-xs font-medium text-left">{toastMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
