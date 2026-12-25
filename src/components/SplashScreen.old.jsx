import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * SplashScreen — Figma nodes: 1357:15, 1704:9955
 * Clean #F7FAF9 ("Subtle Background Atmosphere") screen with centered StockWatcha logo mark.
 * Auto-advances after 2.4 s via onDone callback.
 */
export const SplashScreen = ({ onDone }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onDone) onDone();
    }, 2400);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-[#F7FAF9] z-50"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      data-node-id="1357:15"
      data-name="Splash Screen"
    >
      {/* Centered StockWatcha Logo */}
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="w-[96px] h-[96px] rounded-[24px] bg-[#009966] flex items-center justify-center shadow-md">
          <svg
            width="54"
            height="54"
            viewBox="0 0 52 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="8" y="28" width="8" height="16" rx="2" fill="white" fillOpacity="0.9" />
            <rect x="10" y="20" width="4" height="10" rx="1" fill="white" />
            <rect x="22" y="16" width="8" height="28" rx="2" fill="white" fillOpacity="0.9" />
            <rect x="24" y="8" width="4" height="10" rx="1" fill="white" />
            <rect x="36" y="22" width="8" height="22" rx="2" fill="white" fillOpacity="0.9" />
            <rect x="38" y="12" width="4" height="12" rx="1" fill="white" />
            <path
              d="M6 38 L18 26 L30 20 L44 12"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.6"
            />
          </svg>
        </div>

        <h1 className="text-[28px] font-bold tracking-tight leading-none">
          <span className="text-[#17211D]">Stock</span>
          <span className="text-[#009966]">Watcha</span>
        </h1>
      </motion.div>
    </motion.div>
  );
};

export default SplashScreen;
