import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Values from the Figma prototype panel
const SPRING = { type: 'spring', mass: 1, stiffness: 80, damping: 20 };

// When each frame starts (ms): big logo, logo + name, welcome
const FRAME_TIMES = [400, 1200, 2400];

// Icon width for frames 0, 1 and 2
const ICON_WIDTHS = [54, 94, 60];

// Traced from a screenshot. Replace with the SVG exported from Figma when you have it.
const Mascot = ({ width }) => (
  <motion.svg
    viewBox="110 130 490 460"
    initial={false}
    animate={{ width }}
    transition={SPRING}
    className="h-auto shrink-0"
    aria-hidden="true"
  >
    <path d="M575 340C580 440 500 520 420 525L430 470Z" fill="#00B259" />
    <path
      d="M145 370C150 260 285 160 420 160C510 160 565 220 565 290C565 370 500 420 440 465C400 495 405 520 405 565C350 575 310 530 290 485C205 490 145 445 145 370Z"
      fill="#FDFDFD"
      stroke="#04140F"
      strokeWidth="32"
      strokeLinejoin="round"
    />
    <path d="M285 440V485" stroke="#04140F" strokeWidth="26" strokeLinecap="round" />
    <ellipse cx="375" cy="295" rx="33" ry="46" fill="#04140F" />
    <ellipse cx="465" cy="277" rx="33" ry="46" fill="#04140F" />
    <circle cx="349" cy="288" r="12" fill="#FDFDFD" />
    <circle cx="439" cy="270" r="12" fill="#FDFDFD" />
  </motion.svg>
);

export const SplashScreen = ({ onDone }) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const timers = FRAME_TIMES.map((time, i) => setTimeout(() => setFrame(i + 1), time));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden bg-gradient-to-b from-[#009966] to-[#0D7955]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <AnimatePresence>
        {frame < 3 && (
          <motion.div
            key="logo"
            className="absolute inset-0 flex items-center justify-center"
            exit={{ opacity: 0 }}
          >
            <Mascot width={ICON_WIDTHS[frame]} />
            <motion.div
              className="overflow-hidden whitespace-nowrap"
              initial={{ width: 0, opacity: 0 }}
              animate={frame === 2 ? { width: 'auto', opacity: 1 } : { width: 0, opacity: 0 }}
              transition={SPRING}
            >
              <h1 className="pl-2 text-[28px] font-bold tracking-tight text-white">StockWatcha</h1>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {frame === 3 && (
        <motion.div
          className="absolute inset-0"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          transition={SPRING}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <p className="text-2xl">Welcome to</p>
            <h1 className="text-4xl font-bold tracking-tight">StockWatcha</h1>
          </div>
          <button
            type="button"
            onClick={onDone}
            className="absolute bottom-[16%] left-1/2 h-[60px] w-[calc(100%-52px)] max-w-[350px] -translate-x-1/2 rounded-full bg-[#F7FAF9] text-base font-semibold text-[#17211D] shadow-lg"
          >
            GET STARTED
          </button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default SplashScreen;
