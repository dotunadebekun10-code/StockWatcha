import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { MOCK_STOCKS } from '../data/mockStocks';
import { SPRING } from '../utils/animations';

const TABS = [
  { id: 'active', label: 'Most Active' },
  { id: 'gainers', label: 'Top Gainers' },
  { id: 'losers', label: 'Top Losers' },
];

export const MarketMovers = ({ onBack, onSelectStock }) => {
  const [activeTab, setActiveTab] = useState('active'); // 'active' | 'gainers' | 'losers'

  const getSortedStocks = () => {
    if (activeTab === 'gainers') {
      return MOCK_STOCKS.filter((s) => s.isPositive && s.changePercent > 0).sort(
        (a, b) => b.changePercent - a.changePercent
      );
    }
    if (activeTab === 'losers') {
      return MOCK_STOCKS.filter((s) => !s.isPositive || s.changePercent < 0).sort(
        (a, b) => a.changePercent - b.changePercent
      );
    }
    return MOCK_STOCKS;
  };

  return (
    <div 
      className="min-h-screen bg-[#F7FAF9] pb-24 pt-4 px-4 sm:px-6 max-w-[440px] mx-auto"
      data-node-id="1543:5732"
      data-name="Market Movers Page"
    >
      {/* Header */}
      <div className="relative flex items-center justify-center h-10 mb-5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="absolute left-0 p-1 text-[#414D48] cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[16px] font-semibold text-[#17211D]">
          Market Movers
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex bg-[#EBF0EE] p-1 rounded-xl mb-5">
        {TABS.map((tab) => (
          <motion.button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            whileTap={{ scale: 0.94 }}
            transition={SPRING}
            className={`relative flex-1 py-2 text-[13.5px] rounded-lg cursor-pointer ${
              activeTab === tab.id ? 'text-[#009966] font-semibold' : 'text-[#76837D] font-medium'
            }`}
          >
            {activeTab === tab.id && (
              <motion.span
                layoutId="moversTabPill"
                transition={SPRING}
                className="absolute inset-0 bg-white rounded-lg shadow-sm"
              />
            )}
            <span className="relative">{tab.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Stock Movers List */}
      <div className="flex flex-col gap-3">
        {getSortedStocks().map((stock, index) => (
          <motion.div
            key={`${activeTab}-${stock.symbol}`}
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ ...SPRING, delay: Math.min(index, 6) * 0.035 }}
            onClick={() => onSelectStock(stock)}
            className="bg-white rounded-2xl p-4 flex items-center justify-between gap-3 cursor-pointer shadow-sm"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#E6F5F0] text-[#009966] font-bold text-sm flex items-center justify-center border border-[#009966]/15">
                {stock.symbol.slice(0, 4)}
              </div>
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold text-[#17211D] leading-tight truncate">
                  {stock.name}
                </h3>
                <p className="text-[12.5px] text-[#76837D] mt-0.5 truncate">
                  {stock.symbol} · NGX · {stock.sector}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-[15px] font-semibold text-[#17211D]">
                ₦{stock.price.toFixed(2)}
              </p>
              <p className={`text-[12.5px] font-medium ${
                stock.isPositive ? 'text-[#15803D]' : 'text-[#DC2626]'
              }`}>
                {stock.isPositive ? '+' : ''}{stock.changePercent}%
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MarketMovers;
