import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

/**
 * HelpArticle (Figma node 1734:20641 — "Help")
 * Strictly follows Figma element-for-element, text-for-text:
 * - Header: Back arrow + "Help"
 * - 6 exact sections:
 *   1. Getting Started
 *   2. Understanding what you see
 *   3. Guest or account
 *   4. When a figure says “not available”
 *   5. Numbers differ from another app?
 *   6. Still Stuck
 */
export const HelpArticle = ({ onBack, onOpenLiveChat }) => {
  const sections = [
    {
      title: 'Getting Started',
      body: "Home shows a company to explore, a lesson to continue and market movers. Stocks lets you search for a company by name or ticker and open its page. Guide teaches the ideas behind the numbers, from Beginner to Intermediate. Watchlists keeps the companies you're researching in one place.",
    },
    {
      title: 'Understanding what you see',
      body: 'If a metric is unfamiliar, look for the short explanation beside it. It links to a Guide lesson, and when you finish, you can return to the company you were reading.',
    },
    {
      title: 'Guest or account',
      body: 'As a guest you can search, read company pages and take lessons. Your learning level and progress last for this session only. With an account, your watchlists, progress and settings are saved.',
    },
    {
      title: 'When a figure says “not available”',
      body: "It means we don't have that information from our sources yet. We never estimate or fill it in.",
    },
    {
      title: 'Numbers differ from another app?',
      body: 'Sources and update times vary. Check the source and “as of” time shown on the company page.',
    },
    {
      title: 'Still Stuck',
      body: 'Send us a message with Give feedback below. Direct support contact: Live chat.',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.22, ease: 'easeInOut' }}
      className="min-h-screen bg-[#F7FAF9] pb-24 pt-6 px-4 sm:px-6 max-w-[440px] mx-auto"
      data-node-id="1734:20641"
      data-name="Help"
    >
      {/* Top Bar */}
      <div className="flex items-center gap-4 h-[46px] mb-6">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="text-[#17211D] hover:text-[#009966] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[18px] font-semibold text-[#17211D]">Help</h1>
      </div>

      {/* Help Sections */}
      <div className="flex flex-col gap-5">
        {sections.map((section, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#E3EAE6] rounded-2xl p-5 shadow-sm"
          >
            <h2 className="text-[15px] font-semibold text-[#17211D] mb-2.5">
              {section.title}
            </h2>
            <p className="text-[13.5px] text-[#414D48] leading-[21px]">
              {section.body}
            </p>
          </div>
        ))}

        {onOpenLiveChat && (
          <button
            type="button"
            onClick={onOpenLiveChat}
            className="w-full h-12 bg-[#006B48] hover:bg-[#005A3C] text-[#F7FAF9] text-[15px] font-medium rounded-xl transition-colors cursor-pointer"
          >
            Open Live Chat
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default HelpArticle;
