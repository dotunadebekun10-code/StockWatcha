import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ArrowDownRight, Building2 } from 'lucide-react';
import { MOCK_STOCKS } from '../data/mockStocks';

/**
 * SectorBrowser
 * Dedicated NGX Sector Browser view for exploring listed equities grouped by sector.
 */
export const SectorBrowser = ({ onBack, onSelectStock }) => {
  const sectors = ['Banking', 'Industrials', 'Telecommunications', 'Consumer Goods', 'Energy', 'Insurance'];
  const [selectedSector, setSelectedSector] = useState('Banking');

  const sectorStocks = MOCK_STOCKS.filter((stock) =>
    stock.sector.toLowerCase().includes(selectedSector.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.22, ease: 'easeInOut' }}
      className="min-h-screen bg-[#F7FAF9] pb-24 pt-6 px-4 sm:px-6 max-w-[440px] mx-auto"
      data-name="NGX Sector Browser"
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
            NGX Sectors
          </h1>
          <p className="text-[13px] text-[#76837D]">
            Browse Nigerian Exchange industries
          </p>
        </div>
      </div>

      {/* Sector Selector */}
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

      {/* Sector Summary Card */}
      <div className="bg-white border border-[#E3EAE6] rounded-2xl p-4 mb-5 shadow-sm flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-xl bg-[#E6F5F0] text-[#009966] flex items-center justify-center shrink-0">
          <Building2 className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-[15px] font-semibold text-[#17211D]">{selectedSector}</h2>
          <p className="text-[12.5px] text-[#76837D]">
            {sectorStocks.length} {sectorStocks.length === 1 ? 'company' : 'companies'} listed on NGX
          </p>
        </div>
      </div>

      {/* Stocks in Sector */}
      <div className="flex flex-col gap-3">
        {sectorStocks.map((stock) => (
          <div
            key={stock.symbol}
            onClick={() => onSelectStock(stock)}
            className="bg-white border border-[#E3EAE6] rounded-2xl p-4 flex items-center justify-between hover:border-[#009966]/40 hover:shadow-sm transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#E6F5F0] text-[#009966] font-bold text-sm flex items-center justify-center border border-[#009966]/15">
                {stock.symbol.slice(0, 4)}
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-[#17211D] leading-tight">
                  {stock.name}
                </h3>
                <p className="text-[12.5px] text-[#76837D] mt-0.5 uppercase tracking-wide">
                  {stock.symbol} · {stock.exchange}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-[15px] font-semibold text-[#17211D]">
                ₦{stock.price.toFixed(2)}
              </p>
              <p
                className={`text-[12.5px] font-medium inline-flex items-center ${
                  stock.isPositive ? 'text-[#00A63E]' : 'text-[#DC2626]'
                }`}
              >
                {stock.isPositive ? (
                  <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />
                )}
                {stock.isPositive ? '+' : ''}
                {stock.changePercent}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default SectorBrowser;
