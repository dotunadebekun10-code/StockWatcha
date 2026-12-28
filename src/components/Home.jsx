import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, ArrowRight, ChevronUp, Newspaper, Bell, Search, User } from 'lucide-react';
import { MOCK_STOCKS } from '../data/mockStocks';

// Same spring as the Market Movers page
const SPRING = { type: 'spring', stiffness: 380, damping: 30, mass: 0.8 };

export const Home = ({ userName = 'Investor', onSelectStock, onViewAllStocks, onOpenGuide, onOpenMarketMovers, onOpenNews, onOpenNotifications, onOpenMarketIntelligence }) => {
  const [activeMoverTab, setActiveMoverTab] = useState('active'); // 'active' | 'gainers' | 'losers'
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const featuredStock = MOCK_STOCKS[0]; // Dangote Cement

  const guideCards = [
    {
      title: 'Welcome to Stockwatcha 👋',
      subtitle: 'Understand the market. Make better decisions.',
    },
    {
      badge: 'Beginner guide · 3 min read',
      title: 'Understanding Company Financials',
      subtitle: 'Learn how to read revenue, profit margins, and P/E ratios on the NGX.',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCardIndex((prev) => (prev + 1) % guideCards.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [guideCards.length]);

  const getFilteredMovers = () => {
    if (activeMoverTab === 'gainers') {
      return MOCK_STOCKS.filter((s) => s.isPositive && s.changePercent > 0).sort(
        (a, b) => b.changePercent - a.changePercent
      );
    }
    if (activeMoverTab === 'losers') {
      return MOCK_STOCKS.filter((s) => !s.isPositive || s.changePercent < 0).sort(
        (a, b) => a.changePercent - b.changePercent
      );
    }
    return MOCK_STOCKS;
  };

  return (
    <div 
      className="min-h-screen bg-[#F7FAF9] pb-24 pt-4 px-4 sm:px-6 max-w-[440px] mx-auto"
      data-node-id="1038:41"
      data-name="Home Page for Begineers"
    >
      {/* Top Greeting */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="w-[30px] h-[30px] shrink-0 rounded-full bg-[#009966] text-white flex items-center justify-center">
          <User className="w-5 h-5" />
        </div>
        <div className="flex-1">
        <h1 className="text-[16px] font-semibold text-[#17211D]">
          Good morning, {userName}
        </h1>
        <p className="text-[14px] text-[#414D48]">
          Let’s keep learning and growing
        </p>
        </div>
        <button type="button" onClick={onViewAllStocks} aria-label="Search stocks" className="p-1.5 text-[#414D48] cursor-pointer">
          <Search className="w-5 h-5" />
        </button>
        <button type="button" onClick={onOpenNotifications} aria-label="Notifications" className="p-1.5 text-[#414D48] cursor-pointer">
          <Bell className="w-5 h-5" />
        </button>
      </div>

      {/* Green Card Carousel (auto-swipes every 5s) */}
      <div className="mb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCardIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            onClick={onOpenGuide}
            className="w-full min-h-[126px] flex flex-col justify-center bg-[#006B48] text-white rounded-2xl p-5 shadow-md relative overflow-hidden cursor-pointer"
          >
            <div className="relative z-10">
              {guideCards[activeCardIndex].badge && (
              <div className="inline-flex items-center bg-white/20 text-white text-[12px] font-medium px-2.5 py-1 rounded-full mb-2.5 backdrop-blur-sm">
                <span>{guideCards[activeCardIndex].badge}</span>
              </div>
              )}
              <h2 className="text-[20px] font-semibold leading-snug tracking-tight mb-1.5">
                {guideCards[activeCardIndex].title}
              </h2>
              <p className="text-[13px] text-emerald-100 leading-relaxed">
                {guideCards[activeCardIndex].subtitle}
              </p>
            </div>
            <div className="absolute right-[-20px] bottom-[-20px] w-36 h-36 bg-white/10 rounded-full pointer-events-none blur-xl" />
          </motion.div>
        </AnimatePresence>

        {/* Carousel Dots */}
        <div className="flex items-center justify-center gap-1.5 mt-2.5">
          {guideCards.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveCardIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                activeCardIndex === idx ? 'w-5 bg-[#009966]' : 'w-1.5 bg-[#E3EAE6]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Featured: Company to Explore */}
      <div className="mb-7">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[17px] font-semibold text-[#17211D]">
            Company to explore
          </h3>
          <button 
            type="button"
            onClick={onViewAllStocks}
            className="text-[14px] font-medium text-[#009966] hover:underline cursor-pointer"
          >
            View all
          </button>
        </div>

        {/* Featured Card */}
        <div 
          onClick={() => onSelectStock(featuredStock)}
          className="bg-white border border-[#E3EAE6] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#E6F5F0] text-[#009966] font-bold text-sm flex items-center justify-center border border-[#009966]/20">
                {featuredStock.symbol.slice(0, 4)}
              </div>
              <div>
                <h4 className="text-[16px] font-semibold text-[#17211D] leading-tight">
                  {featuredStock.name}
                </h4>
                <p className="text-[13px] text-[#76837D] mt-0.5">
                  {featuredStock.symbol} · {featuredStock.exchange} · {featuredStock.sector}
                </p>
              </div>
            </div>
          </div>

          {/* Price & Change */}
          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-[22px] font-bold text-[#17211D]">
              ₦{featuredStock.price.toFixed(2)}
            </span>
            <span className="inline-flex items-center text-[14px] font-medium text-[#00A63E]">
              <ChevronUp className="w-4 h-4 mr-0.5" />
              +{featuredStock.changePercent}% (₦{featuredStock.change.toFixed(2)})
            </span>
          </div>

          {/* Key Metrics Bento */}
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#E3EAE6] text-left mb-4">
            <div>
              <p className="text-[12px] text-[#76837D]">52W High</p>
              <p className="text-[14px] font-semibold text-[#17211D]">₦{featuredStock.high52}</p>
            </div>
            <div>
              <p className="text-[12px] text-[#76837D]">52W Low</p>
              <p className="text-[14px] font-semibold text-[#17211D]">₦{featuredStock.low52}</p>
            </div>
            <div>
              <p className="text-[12px] text-[#76837D]">Market Cap</p>
              <p className="text-[14px] font-semibold text-[#17211D]">{featuredStock.marketCap}</p>
            </div>
          </div>

          {/* Explore CTA */}
          <button 
            type="button"
            className="w-full h-11 bg-[#006B48] hover:bg-[#00553A] text-white text-[14px] font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Explore Company</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Market Movers */}
      <div className="mb-7">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[17px] font-semibold text-[#17211D]">
            Market Movers
          </h3>
          <button 
            type="button"
            onClick={onOpenMarketMovers}
            className="text-[14px] font-medium text-[#009966] hover:underline cursor-pointer"
          >
            View all
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-[#EBF0EE] p-1 rounded-xl mb-4">
          {[
            { id: 'active', label: 'Most Active' },
            { id: 'gainers', label: 'Top Gainers' },
            { id: 'losers', label: 'Top Losers' },
          ].map((tab) => (
            <motion.button
              key={tab.id}
              type="button"
              onClick={() => setActiveMoverTab(tab.id)}
              whileTap={{ scale: 0.94 }}
              transition={SPRING}
              className={`relative flex-1 py-1.5 text-[13px] font-medium rounded-lg cursor-pointer ${
                activeMoverTab === tab.id ? 'text-[#009966]' : 'text-[#76837D]'
              }`}
            >
              {activeMoverTab === tab.id && (
                <motion.span layoutId="homeMoverPill" transition={SPRING} className="absolute inset-0 bg-white rounded-lg shadow-sm" />
              )}
              <span className="relative">{tab.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Stock List */}
        <div className="flex flex-col gap-2.5">
          {getFilteredMovers().slice(0, 4).map((stock, index) => (
            <motion.div
              key={`${activeMoverTab}-${stock.symbol}`}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ ...SPRING, delay: index * 0.035 }}
              onClick={() => onSelectStock(stock)}
              className="bg-white border border-[#E3EAE6] rounded-xl p-3.5 flex items-center justify-between hover:border-[#009966]/40 transition-colors cursor-pointer shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F3FAF7] text-[#009966] font-semibold text-xs flex items-center justify-center border border-[#E3EAE6]">
                  {stock.symbol.slice(0, 3)}
                </div>
                <div>
                  <h4 className="text-[14.5px] font-semibold text-[#17211D] leading-tight">
                    {stock.name}
                  </h4>
                  <p className="text-[12px] text-[#76837D]">
                    {stock.symbol} · {stock.sector}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-[15px] font-semibold text-[#17211D]">
                  ₦{stock.price.toFixed(2)}
                </p>
                <p className={`text-[12.5px] font-medium flex items-center justify-end ${
                  stock.isPositive ? 'text-[#00A63E]' : 'text-[#DC2626]'
                }`}>
                  {stock.isPositive ? (
                    <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />
                  )}
                  {stock.isPositive ? '+' : ''}{stock.changePercent}%
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* News Teaser Card */}
      <button type="button" onClick={onOpenMarketIntelligence} className="mb-3 text-[14px] font-medium text-[#009966] hover:underline cursor-pointer">
        See market intelligence
      </button>
      <div 
        onClick={onOpenNews}
        className="bg-white border border-[#E3EAE6] rounded-2xl p-4 shadow-sm hover:border-[#009966]/40 transition-colors cursor-pointer"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#009966]">
            <Newspaper className="w-3.5 h-3.5" />
            <span>Market News</span>
          </span>
          <span className="text-[11px] text-[#76837D]">Sept 25, 2026</span>
        </div>
        <h4 className="text-[14.5px] font-semibold text-[#17211D] leading-snug mb-1">
          Aliko Dangote, Ethiopia and Djibouti to build $600m fuel pipeline
        </h4>
        <p className="text-[12.5px] text-[#76837D] line-clamp-2">
          Project will connect Djibouti's port with distribution facilities across East Africa...
        </p>
      </div>
    </div>
  );
};

export default Home;
