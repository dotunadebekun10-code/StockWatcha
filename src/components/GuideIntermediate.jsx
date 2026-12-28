import React from 'react';
import { motion } from 'framer-motion';
import {
  FileSpreadsheet,
  TrendingUp,
  Scale,
  Coins,
  ShieldCheck,
  GitCompare,
  Settings,
} from 'lucide-react';

/**
 * GuideIntermediate (Guide Page for Intermediate)
 * Strictly follows Figma node 2157:39878:
 * - Header: "Your Learning Journey" + "Take your research further, one concept at a time" + Settings icon
 * - Segmented toggle: "Beginner Path" | "Intermediate Path" (badge 6)
 * - Exact 6 intermediate lesson cards from Figma 2157:39878
 * - Tapping a card opens the lesson reader (GuideExpanded)
 */
export const GuideIntermediate = ({
  onOpenLesson,
  onOpenSettings,
  onSwitchToBeginner,
}) => {
  const intermediateCards = [
    {
      moduleIndex: 2,
      title: 'Reading Financial Statements',
      subtitle:
        'Explore the income statement, balance sheet and cash flow statement to assess a company’s financial position.',
      icon: FileSpreadsheet,
    },
    {
      moduleIndex: 1,
      title: 'Analysing Growth and Profitability',
      subtitle:
        'Examine revenue growth and profit margins to understand how a company’s performance changes over time.',
      icon: TrendingUp,
    },
    {
      moduleIndex: 2,
      title: 'Understanding Valuation Ratios',
      subtitle:
        'Learn how ratios such as P/E help compare a share’s price with a company’s financial performance.',
      icon: Scale,
    },
    {
      moduleIndex: 3,
      title: 'Analysing Dividends and Sustainability',
      subtitle:
        'Assess dividend yields, earnings and cash flow to understand whether dividend payments may be sustainable.',
      icon: Coins,
    },
    {
      moduleIndex: 1,
      title: 'Financial Health, Debt and Cash Flow',
      subtitle:
        'Investigate a company’s debt, cash generation and ability to meet its financial obligations.',
      icon: ShieldCheck,
    },
    {
      moduleIndex: 6,
      title: 'Comparing Companies and Evaluating Risk',
      subtitle:
        'Compare businesses using consistent financial measures while accounting for their risks and differences.',
      icon: GitCompare,
    },
  ];

  return (
    <div
      className="min-h-screen bg-[#F7FAF9] pb-24 pt-6 px-4 sm:px-6 max-w-[440px] mx-auto"
      data-node-id="2157:39878"
      data-name="Guide Page for Intermediate"
    >
      {/* Page Header + Settings */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <div>
          <h1 className="text-[20px] font-bold text-[#17211D] leading-tight">
            Your Learning Journey
          </h1>
          <p className="text-[14px] text-[#76837D] mt-1">
            Take your research further, one concept at a time
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Guide Settings"
          className="p-1.5 text-[#17211D] hover:text-[#009966] transition-colors cursor-pointer shrink-0"
        >
          <Settings className="w-6 h-6" />
        </button>
      </div>

      {/* Segmented Path Toggle */}
      <div className="bg-white border border-[#E3EAE6] p-1 rounded-xl flex items-center mb-6 shadow-sm relative">
        <button
          type="button"
          onClick={() => onSwitchToBeginner && onSwitchToBeginner()}
          className="relative z-10 flex-1 py-2 px-3 rounded-lg text-[13.5px] font-semibold text-[#76837D] hover:text-[#17211D] transition-colors cursor-pointer"
        >
          Beginner Path
        </button>

        <button
          type="button"
          className="relative z-10 flex-1 py-2 px-3 rounded-lg text-[13.5px] font-semibold flex items-center justify-center gap-2 text-white transition-colors cursor-pointer"
        >
          <motion.div
            layoutId="guidePathPill"
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="absolute inset-0 bg-[#009966] rounded-lg shadow-sm -z-10"
          />
          <span>Intermediate Path</span>
          <span className="w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center bg-white/20 text-white">
            6
          </span>
        </button>
      </div>

      {/* Lesson Cards List */}
      <div className="flex flex-col gap-4">
        {intermediateCards.map((card, index) => {
          const IconComponent = card.icon;
          return (
            <div
              key={index}
              onClick={() => onOpenLesson && onOpenLesson(card.moduleIndex)}
              className="bg-white border border-[#E3EAE6] rounded-2xl p-5 shadow-sm hover:border-[#009966]/40 hover:shadow-md transition-all cursor-pointer flex items-center justify-between gap-4 min-h-[155px]"
            >
              <div className="flex-1 min-w-0">
                <h2 className="text-[16px] font-semibold text-[#17211D] leading-snug mb-2">
                  {card.title}
                </h2>
                <p className="text-[12.5px] text-[#76837D] leading-relaxed">
                  {card.subtitle}
                </p>
              </div>

              <div className="w-[110px] h-[88px] rounded-xl bg-[#E6F5F0] flex items-center justify-center shrink-0">
                <IconComponent className="w-10 h-10 text-[#009966]" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GuideIntermediate;
