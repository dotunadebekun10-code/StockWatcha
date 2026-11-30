import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, RefreshCw } from 'lucide-react';

/**
 * NewsEmptyState (Figma node 1734:23253 — "News empty state Page")
 * Strictly follows Figma element-for-element, text-for-text:
 * - Back arrow + "News" header
 * - White card with RefreshCw icon, "No news available", "Pull down to refresh"
 */
export const NewsEmptyState = ({ onBack, onRefresh }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.22, ease: 'easeInOut' }}
      className="min-h-screen bg-[#F7FAF9] pb-24 pt-6 px-5 max-w-[440px] mx-auto"
      data-node-id="1734:23253"
      data-name="News empty state Page"
    >
      {/* Top Header */}
      <div className="flex items-center gap-4 mb-8 h-[46px]">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="text-[#17211D] hover:text-[#009966] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[18px] font-semibold text-[#17211D]">News</h1>
      </div>

      {/* Empty State Card */}
      <div
        onClick={onRefresh}
        className="bg-white border border-[#E3EAE6] rounded-2xl h-[144px] flex flex-col items-center justify-center text-center px-6 shadow-sm cursor-pointer hover:border-[#009966]/40 transition-colors"
      >
        <RefreshCw className="w-6 h-6 text-[#5B6862] mb-3" />
        <p className="text-[15px] font-semibold text-[#17211D] leading-[19px]">
          No news available
        </p>
        <p className="text-[13px] text-[#76837D] leading-[20px] mt-1">
          Pull down to refresh
        </p>
      </div>
    </motion.div>
  );
};

export default NewsEmptyState;
