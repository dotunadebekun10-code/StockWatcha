import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';

// Data Sources, Figma node 1734:20884
const sections = [
  {
    title: 'What we show and where it comes from',
    items: [
      'Company information (name, ticker, industry, description, management): [source to be confirmed].',
      'Market data (price, previous close, daily change, 52-week high and low, volume, number of trades): [provider to be confirmed].',
      'Financials (revenue, profit, EPS, market capitalisation and history): [source to be confirmed].',
      'Dividends (dividend per share, yield, history): [source to be confirmed].',
      'Risks and market updates: each item names its source and date where available.',
      'Lessons: written by StockWatcha for education.',
    ],
  },
  {
    title: 'How to read it',
    items: [
      'Look for the source and “as of” date on each section.',
      'Market data can be delayed. The update time tells you how current it is.',
      'If we don’t have a figure, it shows “not available”. We never estimate it.',
    ],
  },
];

export const DataSources = ({ onBack }) => (
  <motion.div
    className="min-h-screen bg-[#F7FAF9] pb-24"
    initial={{ opacity: 0, x: 40 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -40 }}
    transition={{ duration: 0.22 }}
    data-node-id="1734:20884"
  >
    <div className="max-w-[440px] mx-auto px-5 pt-5">
      <div className="flex items-center gap-3 mb-6">
        <button type="button" onClick={onBack} aria-label="Back" className="p-1 text-[#414D48] cursor-pointer">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[16px] font-semibold text-[#17211D]">Data Sources</h1>
      </div>

      <p className="text-[14px] text-[#414D48] leading-relaxed mb-5">
        Trust matters when you’re researching a company, so StockWatcha is designed to show where
        information comes from and when it was last updated.
      </p>

      {sections.map((section) => (
        <div key={section.title} className="border-b border-[#E3EAE6] mb-5 pb-4">
          <h2 className="text-[16px] font-semibold text-[#17211D] mb-2">{section.title}</h2>
          <ul className="list-disc pl-5 space-y-1 text-[14px] text-[#76837D] leading-relaxed">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}

      <h2 className="text-[16px] font-semibold text-[#17211D] mb-1">Spotted a mistake?</h2>
      <p className="text-[14px] text-[#76837D]">Tell us through Give feedback in Help &amp; Support.</p>
    </div>
  </motion.div>
);

export default DataSources;
