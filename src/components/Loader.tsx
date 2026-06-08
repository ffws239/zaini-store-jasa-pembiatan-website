import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500); // Allow splash animation to conclude
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.6, ease: "easeInOut" } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy-950 text-white"
    >
      <div className="relative flex flex-col items-center">
        {/* Animated Gold Ring Glow */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-8 rounded-full border-2 border-dashed border-gold-primary opacity-30"
          style={{ width: "160px", height: "160px" }}
        />

        {/* Brand Main Emblem Symbol */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-b from-navy-900 to-navy-950 portrait:w-20 portrait:h-20 shadow-xl border-2 border-gold-primary"
        >
          <span className="font-display text-3xl font-extrabold tracking-widest text-gold-primary">ZS</span>
        </motion.div>

        {/* Brand Text Name with dynamic scale */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-display text-4xl portrait:text-3xl font-extrabold tracking-[0.3em] gold-gradient-text uppercase"
        >
          Zaini Store
        </motion.h1>

        {/* Premium Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.6 }}
          className="mt-2 font-sans text-xs tracking-widest text-navy-200 uppercase"
        >
          Digital Web Architecture
        </motion.p>

        {/* Loading Progress Bar */}
        <div className="mt-12 h-1 overflow-hidden rounded-full bg-navy-900" style={{ width: "240px" }}>
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            className="h-full bg-linear-to-r from-gold-primary via-gold-bright to-gold-dark"
          />
        </div>

        {/* Progress Value Counter */}
        <motion.span
          className="mt-3 font-mono text-xs text-gold-primary"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          {Math.min(progress, 100)}% LOADING
        </motion.span>
      </div>

      {/* Elegant visual line decoration */}
      <div className="absolute bottom-10 left-10 right-10 flex items-center justify-between text-[10px] font-mono tracking-widest text-navy-400">
        <span>PREMIUM WEB DESIGN JASA</span>
        <span>EST. 2026</span>
      </div>
    </motion.div>
  );
}
