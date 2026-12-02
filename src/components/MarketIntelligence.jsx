import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, TrendingDown, Newspaper, ArrowRight } from 'lucide-react';

/**
 * MarketIntelligence (Figma "Market Intelligence — See more")
 * Displays NGX sector trends, macro indicators, and market intelligence briefs.
 */
export const MarketIntelligence = ({ onBack, onOpenNews }) => {
  const [selectedSector, setSelectedSector] = useState('All');

  const sectors = ['All', 'Banking', 'Industrials', 'Telecoms', 'Consumer Goods'];

  const insights = [
    {
      sector: 'Banking',
      title: 'NGX Banking Index Gains Momentum Ahead of Interim Results',
      summary:
        'Tier-1 lenders including GTCO and Zenith Bank continue to see strong institutional interest driven by net interest income growth.',
      trend: '+2.4%',
      isPositive: true,
      time: '2h ago',
    },
    {
      sector: 'Industrials',
      title: 'Cement Producers Maintain Margin Resilience',
      summary:
        'Dangote Cement and BUA Cement focus on energy efficiency and domestic infrastructure demand across Nigeria.',
      trend: '+1.1%',
      isPositive: true,
      time: '4h ago',
    },
    {
      sector: 'Telecoms',
      title: 'Data Traffic Growth Supports Telecom Revenue Outlook',
      summary:
        'Expanding 4G/5G adoption and fintech wallet activity remain key growth drivers for MTN Nigeria.',
      trend: '+0.8%',
      isPositive: true,
      time: '6h ago',
    },
    {
      sector: 'Consumer Goods',
      title: 'FMCG Companies Navigate Input Cost Pressures',
      summary:
        'Consumer staples firms are adjusting pricing and local sourcing strategies to protect operating margins.',
      trend: '-0.6%',
      isPositive: false,
      time: '1d ago',
    },
  ];

  const filteredInsights =
    selectedSector === 'All'
      ? insights
      : insights.filter((item) => item.sector === selectedSector);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.22, ease: 'easeInOut' }}
      className="min-h-screen bg-[#F7FAF9] pb-24 pt-6 px-4 sm:px-6 max-w-[440px] mx-auto"
      data-name="Market Intelligence"
    >
      {/* Header */}
      <div className="flex items-center gap-3.5 mb-5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="w-10 h-10 rounded-xl bg-white border border-[#E3EAE6] flex items-center justify-center text-[#17211D] hover:bg-[#F3FAF7] transition-colors cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-[20px] font-bold text-[#17211D] tracking-tight">
            Market Intelligence
          </h1>
          <p className="text-[13px] text-[#76837D]">
            NGX sector trends & macro briefs
          </p>
        </div>
      </div>

      {/* Sector Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-5 no-scrollbar">
        {sectors.map((sector) => (
          <button
            key={sector}
            type="button"
            onClick={() => setSelectedSector(sector)}
            className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              selectedSector === sector
                ? 'bg-[#009966] text-white shadow-sm'
                : 'bg-white text-[#414D48] border border-[#E3EAE6] hover:bg-[#F3FAF7]'
            }`}
          >
            {sector}
          </button>
        ))}
      </div>

      {/* Insights List */}
      <div className="flex flex-col gap-3.5 mb-6">
        {filteredInsights.map((item, idx) => (
          <div
            key={idx}
            onClick={onOpenNews}
            className="bg-white border border-[#E3EAE6] rounded-2xl p-4 shadow-sm hover:border-[#009966]/40 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#E6F5F0] text-[#009966]">
                {item.sector}
              </span>
              <span
                className={`inline-flex items-center gap-1 text-[12px] font-semibold ${
                  item.isPositive ? 'text-[#00A63E]' : 'text-[#DC2626]'
                }`}
              >
                {item.isPositive ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                {item.trend}
              </span>
            </div>

            <h2 className="text-[15px] font-semibold text-[#17211D] leading-snug mb-1.5">
              {item.title}
            </h2>
            <p className="text-[13px] text-[#414D48] leading-relaxed mb-3">
              {item.summary}
            </p>

            <div className="flex items-center justify-between text-[12px] text-[#76837D]">
              <span className="inline-flex items-center gap-1">
                <Newspaper className="w-3.5 h-3.5" />
                {item.time}
              </span>
              <span className="inline-flex items-center gap-1 text-[#009966] font-medium">
                Read more <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default MarketIntelligence;
