import React, { useState } from 'react';
import { Star, Trash2, Search, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const SPRING = { type: 'spring', stiffness: 380, damping: 30, mass: 0.8 };

export const Watchlist = ({ watchlist, onSelectStock, onRemoveFromWatchlist, onExploreStocks }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredWatchlist = watchlist.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div 
      className="min-h-screen bg-[#F7FAF9] pb-24 pt-4 px-4 sm:px-6 max-w-[440px] mx-auto"
      data-node-id="1979:4578"
      data-name="Watchlsit Page for Begineers"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-[#17211D] tracking-tight">
            My Watchlist
          </h1>
          <p className="text-[14px] text-[#76837D] mt-0.5">
            Track the stocks you're exploring
          </p>
        </div>

        <div className="flex items-center gap-3 pt-0.5">
          <button
            type="button"
            onClick={() => setShowSearch((prev) => !prev)}
            aria-label="Search watchlist"
            className="text-[#17211D] hover:text-[#009966] transition-colors cursor-pointer"
          >
            <Search className="w-[24px] h-[24px]" />
          </button>
          <button
            type="button"
            onClick={onExploreStocks}
            aria-label="Add stock to watchlist"
            className="w-[26px] h-[26px] rounded-full bg-[#EBF0EE] flex items-center justify-center text-[#17211D] hover:text-[#009966] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Optional inline search input when Search icon is tapped */}
      {showSearch && (
        <div className="relative mb-4">
          <Search className="w-4 h-4 text-[#76837D] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search your watchlist..."
            className="w-full h-10 pl-10 pr-4 bg-white border border-[#E3EAE6] rounded-xl text-[14px] text-[#17211D] placeholder:text-[#A5B2AC] focus:outline-none focus:ring-2 focus:ring-[#009966]/20 focus:border-[#009966]"
          />
        </div>
      )}

      {watchlist.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-[#E3EAE6] rounded-2xl p-8 text-center shadow-sm mt-8">
          <div className="w-14 h-14 rounded-full bg-[#E6F5F0] text-[#009966] flex items-center justify-center mx-auto mb-4">
            <Star className="w-7 h-7" />
          </div>
          <h2 className="text-[18px] font-semibold text-[#17211D] mb-1.5">
            Your watchlist is empty
          </h2>
          <p className="text-[13.5px] text-[#76837D] mb-6 max-w-[260px] mx-auto">
            Tap the star icon on any company to save and track it here.
          </p>
          <button
            type="button"
            onClick={onExploreStocks}
            className="w-full h-11 bg-[#009966] hover:bg-[#008055] text-white text-[14px] font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Explore Stocks
          </button>
        </div>
      ) : (
        /* Watchlist Items */
        <div className="flex flex-col gap-3">
          {filteredWatchlist.map((stock, index) => (
            <motion.div
              key={stock.symbol}
              layout
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ ...SPRING, delay: Math.min(index, 6) * 0.035 }}
              className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm"
            >
              <div 
                onClick={() => onSelectStock(stock)}
                className="flex items-center gap-3.5 flex-1 cursor-pointer min-w-0"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E6F5F0] text-[#009966] font-bold text-sm flex items-center justify-center border border-[#009966]/15 flex-shrink-0">
                  {stock.symbol.slice(0, 4)}
                </div>
                <div className="min-w-0 pr-2">
                  <h3 className="text-[15px] font-semibold text-[#17211D] leading-tight truncate">
                    {stock.name}
                  </h3>
                  <p className="text-[13px] text-[#76837D] mt-0.5 truncate">
                    {stock.symbol} · NGX · {stock.sector}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div 
                  onClick={() => onSelectStock(stock)}
                  className="text-right cursor-pointer"
                >
                  <p className="text-[15px] font-semibold text-[#17211D]">
                    ₦{stock.price.toFixed(2)}
                  </p>
                  <p className={`text-[12.5px] font-medium ${
                    stock.isPositive ? 'text-[#15803D]' : 'text-[#DC2626]'
                  }`}>
                    {stock.isPositive ? '+' : ''}{stock.changePercent}%
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveFromWatchlist(stock.symbol)}
                  aria-label="Remove from watchlist"
                  className="text-[#A5B2AC] hover:text-[#DC2626] p-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
