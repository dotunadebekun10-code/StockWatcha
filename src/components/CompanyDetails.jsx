import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Check, Info, ChevronRight, BarChart3, ShieldCheck, Plus } from 'lucide-react';

// Figma node 1722:1218. All figures are sample data.
const DANGOTE = {
  symbol: 'DANGCEM',
  name: 'Dangote Cement Plc',
  price: 652.5,
  change: 8.13,
  changePercent: 1.30,
  marketCap: '₦6.2T',
  high52: '₦780.00',
  low52: '₦480.00',
  exchange: 'NGX',
  sector: 'Industrials',
};

const FINANCIALS = [
  ['Revenue', '₦2.21 Trillion'],
  ['Gross Profit', '₦1.32 Trillion'],
  ['Operating Profit (EBITDA)', '₦1.08 Trillion'],
  ['Profit After Tax', '₦455.5 Billion'],
  ['Earnings Per Share', '₦26.80'],
];

const DIVIDENDS = [
  ['Dividend Per Share', '₦30.00'],
  ['Dividend Yield', '4.5%'],
];

const Card = ({ children }) => (
  <div className="bg-white border border-[#E3EAE6] rounded-2xl overflow-hidden">{children}</div>
);

const Figures = ({ rows }) => (
  <Card>
    <div className="px-4 divide-y divide-[#F0F4F2]">
      {rows.map(([label, value]) => (
        <div key={label} className="py-3 flex justify-between text-[13px]">
          <span className="text-[#76837D]">{label}</span>
          <span className="font-semibold text-[#17211D]">{value}</span>
        </div>
      ))}
    </div>
    <p className="px-4 pb-3 text-[11px] text-[#76837D]">
      Sample figures for this prototype. Not checked against company filings.
    </p>
  </Card>
);

export const CompanyDetails = ({ stock = DANGOTE, onBack, isWatchlisted = false, onToggleWatchlist }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showRisks, setShowRisks] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [copied, setCopied] = useState(false);
  const isPositive = stock.changePercent >= 0;

  // Position of the current price between the 52-week low and high
  const low = parseFloat(stock.low52.replace('₦', ''));
  const high = parseFloat(stock.high52.replace('₦', ''));
  const position = Math.min(100, Math.max(0, ((stock.price - low) / (high - low)) * 100));

  // Phone share sheet where available, otherwise copy to the clipboard
  const share = async () => {
    const text = `${stock.name} (${stock.symbol}) ₦${stock.price}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: stock.name, text });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      }
    } catch {
      // The user closed the share sheet
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-[#F7FAF9] pb-10"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.22 }}
      data-node-id="1722:1218"
    >
      <div className="max-w-[440px] mx-auto px-6 pt-5">
        <div className="flex items-center justify-between mb-6">
          <button type="button" onClick={onBack} aria-label="Back" className="p-1 text-[#17211D] cursor-pointer">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[16px] font-semibold text-[#17211D]">Company details</h1>
          <button type="button" onClick={share} aria-label="Share" className="p-1 text-[#17211D] cursor-pointer">
            {copied ? <Check className="w-5 h-5 text-[#009966]" /> : <Share2 className="w-5 h-5" />}
          </button>
        </div>

        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-14 h-14 rounded-xl bg-white border border-[#E3EAE6] flex items-center justify-center text-[18px] font-bold text-[#006B48]">
            {stock.symbol.slice(0, 2)}
          </div>
          <div className="min-w-0">
            <h2 className="text-[20px] font-semibold text-[#17211D] leading-tight">{stock.name}</h2>
            <p className="text-[12px] text-[#414D48] mt-1">{stock.symbol} · {stock.exchange} · {stock.sector}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-[32px] font-bold text-[#17211D]">₦{stock.price.toFixed(2)}</p>
          <span className={`px-3 py-1.5 rounded-lg text-[12px] font-medium ${isPositive ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-[#FEE2E2] text-[#DC2626]'}`}>
            {isPositive ? '▲ +' : '▼ '}{stock.changePercent.toFixed(2)}% (₦{Math.abs(stock.change).toFixed(2)})
          </span>
        </div>
        <p className="text-[11px] text-[#76837D] mt-1 mb-4">Reference quote · Not a live market feed</p>

        <div className="flex gap-7 border-b border-[#E3EAE6] mb-5">
          {['overview', 'financials', 'dividends'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`relative pb-3 text-[14px] capitalize cursor-pointer ${activeTab === tab ? 'text-[#009966] font-semibold' : 'text-[#76837D]'}`}
            >
              {tab}
              {activeTab === tab && (
                <motion.span
                  layoutId="companyTabLine"
                  transition={{ type: 'spring', stiffness: 380, damping: 30, mass: 0.8 }}
                  className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#009966]"
                />
              )}
            </button>
          ))}
        </div>

        {activeTab === 'financials' && <Figures rows={FINANCIALS} />}
        {activeTab === 'dividends' && <Figures rows={DIVIDENDS} />}

        {activeTab === 'overview' && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-[#17211D]">Market snapshot</h3>
              <button type="button" onClick={() => setShowInfo((v) => !v)} aria-label="About these figures" className="text-[#76837D] cursor-pointer">
                <Info className="w-4 h-4" />
              </button>
            </div>
            {showInfo && (
              <p className="text-[12px] text-[#76837D]">
                The 52-week range shows the lowest and highest price over a year. Market cap is the value of all the company's shares.
              </p>
            )}

            <Card>
              <div className="p-4">
                <div className="grid grid-cols-3 gap-2">
                  {[['52W high', stock.high52], ['52W Low', stock.low52], ['Market Cap', stock.marketCap]].map(([label, value]) => (
                    <div key={label}>
                      <p className="text-[12px] text-[#76837D]">{label}</p>
                      <p className="text-[15px] font-semibold text-[#17211D] mt-1">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-[11px] mt-4 mb-2">
                  <span className="text-[#76837D]">52-week price range</span>
                  <span className="font-semibold text-[#006B48]">₦{stock.price.toFixed(2)}</span>
                </div>
                <div className="relative h-1.5 rounded-full bg-[#E6F5EF]">
                  <div className="h-full rounded-full bg-[#B3CCC2]" style={{ width: `${position}%` }} />
                  <div className="absolute -top-0.5 w-2.5 h-2.5 -ml-1 rounded-full bg-[#006B48]" style={{ left: `${position}%` }} />
                </div>
              </div>
            </Card>

            <h3 className="text-[18px] font-semibold text-[#17211D] mt-3">About Dangote Cement</h3>
            <p className="text-[14px] text-[#414D48] leading-relaxed">
              Dangote Cement produces and distributes cement for construction across Africa. Its shares are listed on the Nigerian Exchange as DANGCEM.
            </p>

            <h3 className="text-[18px] font-semibold text-[#17211D] mt-3">Understand the business</h3>
            <Card>
              {[
                { icon: BarChart3, title: 'Financials & dividends', text: 'Revenue, profit and shareholder returns', action: () => setActiveTab('financials') },
                { icon: ShieldCheck, title: 'Management & risks', text: 'Who leads the business and what to watch', action: () => setShowRisks((v) => !v) },
              ].map(({ icon: Icon, title, text, action }) => (
                <button key={title} type="button" onClick={action} className="w-full flex items-center gap-3 p-4 text-left border-b border-[#F0F4F2] last:border-0 cursor-pointer">
                  <Icon className="w-5 h-5 text-[#006B48]" />
                  <span className="flex-1">
                    <span className="block text-[13px] font-semibold text-[#17211D]">{title}</span>
                    <span className="block text-[11px] text-[#76837D]">{text}</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#76837D]" />
                </button>
              ))}
            </Card>
            {showRisks && (
              <p className="text-[13px] text-[#414D48] leading-relaxed">
                Risks to watch: exchange rate costs for imported equipment, fuel price inflation and changes in construction demand.
              </p>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={() => onToggleWatchlist && onToggleWatchlist(stock)}
          className={`mt-6 w-full h-[48px] rounded-xl flex items-center justify-center gap-2 text-[15px] font-semibold cursor-pointer ${isWatchlisted ? 'bg-white border-2 border-[#006B48] text-[#006B48]' : 'bg-[#006B48] text-white'}`}
        >
          {isWatchlisted ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {isWatchlisted ? 'Remove from watchlist' : 'Add to watchlist'}
        </button>
        <p className="text-center text-[11px] text-[#76837D] mt-2">Keep this company on your research radar.</p>
      </div>
    </motion.div>
  );
};

export default CompanyDetails;
