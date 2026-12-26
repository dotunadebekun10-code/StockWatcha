const toNumber = (value) => parseFloat(String(value ?? '').replace(/[^0-9.-]/g, '')) || 0;

// Turns any screen's stock object into a complete record the other screens can display
export const toStock = (stock) => {
  const match = MOCK_STOCKS.find((s) => s.symbol === stock.symbol);
  if (match) return match;

  const changePercent = toNumber(stock.changePercent ?? stock.change);
  return {
    exchange: 'NGX',
    sector: 'Not available',
    dividendYield: 'Not available',
    peRatio: '—',
    whyInvestorsLike: [],
    risksToKnow: [],
    ...stock,
    price: toNumber(stock.price),
    changePercent,
    isPositive: stock.isPositive ?? changePercent >= 0,
    marketCap: stock.marketCap || 'Not available',
    high52: stock.high52 ? String(stock.high52).replace('₦', '') : '—',
    low52: stock.low52 ? String(stock.low52).replace('₦', '') : '—',
  };
};

export const MOCK_STOCKS = [
  {
    symbol: "DANGCEM",
    name: "Dangote Cement Plc",
    exchange: "NGX",
    sector: "Industrials",
    price: 652.50,
    change: 8.13,
    changePercent: 1.30,
    isPositive: true,
    high52: 780.00,
    low52: 480.00,
    marketCap: "₦6.2T",
    peRatio: 14.8,
    dividendYield: "4.5%",
    badge: "Great for beginners",
    about: "Dangote Cement is Africa's leading cement producer with operations in 10 African countries and an annual production capacity of over 51 million tonnes.",
    whyInvestorsLike: [
      "Market leader with massive scale advantage",
      "Consistent profitability and dividend track record",
      "Expanding presence across West and Central Africa"
    ],
    risksToKnow: [
      "Exposure to foreign exchange volatility on equipment imports",
      "Energy cost fluctuations affecting production margins"
    ]
  },
  {
    symbol: "MTNN",
    name: "MTN Nigeria",
    exchange: "NGX",
    sector: "Telecommunications",
    price: 420.00,
    change: 11.40,
    changePercent: 2.80,
    isPositive: true,
    high52: 510.00,
    low52: 320.00,
    marketCap: "₦8.7T",
    peRatio: 12.4,
    dividendYield: "5.8%",
    badge: "Great for beginners",
    about: "MTN Nigeria is a leading telecoms company that provides voice, data, fintech and digital services to over 77 million subscribers across Nigeria.",
    whyInvestorsLike: [
      "Market leader in Nigeria telecoms and data",
      "Strong brand and massive customer base",
      "Consistent revenue growth propelled by mobile fintech (MoMo)"
    ],
    risksToKnow: [
      "Regulatory scrutiny and spectrum license renewals",
      "Macroeconomic inflation pressures on consumer spending"
    ]
  },
  {
    symbol: "GTCO",
    name: "Guaranty Trust Holding Co.",
    exchange: "NGX",
    sector: "Banking",
    price: 44.10,
    change: 0.50,
    changePercent: 1.13,
    isPositive: true,
    high52: 52.00,
    low52: 34.00,
    marketCap: "₦1.3T",
    peRatio: 4.1,
    dividendYield: "8.2%",
    badge: "High Dividend",
    about: "GTCO is one of Nigeria's premier financial services institutions, offering retail and corporate banking, asset management, and payments.",
    whyInvestorsLike: [
      "Industry benchmark for cost-efficiency and return on equity",
      "Generous and reliable semi-annual dividend payouts",
      "Expanding non-banking payment ecosystem (HabariPay)"
    ],
    risksToKnow: [
      "Interest rate policy changes by the Central Bank",
      "Asset quality risks in challenging macroeconomic cycles"
    ]
  },
  {
    symbol: "NESTLE",
    name: "Nestle Nigeria Plc",
    exchange: "NGX",
    sector: "Consumer Goods",
    price: 910.00,
    change: -4.50,
    changePercent: -0.49,
    isPositive: false,
    high52: 1150.00,
    low52: 780.00,
    marketCap: "₦721B",
    peRatio: 18.2,
    dividendYield: "3.2%",
    badge: "Household Brand",
    about: "Nestle Nigeria manufactures and markets household food and beverage brands including Maggi, Milo, Nescafe, and Golden Morn.",
    whyInvestorsLike: [
      "Everyday consumer staples with high repeat purchasing",
      "Unrivaled brand loyalty across all demographics",
      "Strong backing and technology transfer from Nestle S.A."
    ],
    risksToKnow: [
      "Raw material and agricultural commodity price inflation",
      "Foreign exchange exposure on imported packaging materials"
    ]
  },
  {
    symbol: "AIICO",
    name: "AIICO Insurance Plc",
    exchange: "NGX",
    sector: "Insurance",
    price: 4.01,
    change: -0.13,
    changePercent: -3.14,
    isPositive: false,
    high52: 5.20,
    low52: 2.80,
    marketCap: "₦146B",
    peRatio: 6.8,
    dividendYield: "6.1%",
    badge: "Value Play",
    about: "AIICO Insurance is a leading financial services group in Nigeria offering life, general insurance, health management, and asset pensions.",
    whyInvestorsLike: [
      "Low price-per-share entry point for beginner portfolios",
      "Expanding retail life insurance penetration",
      "Strong underwriting investment portfolio"
    ],
    risksToKnow: [
      "Inflation risk on long-term policy reserve valuations",
      "Relatively low trading liquidity compared to large caps"
    ]
  },
  {
    symbol: "SEPLAT",
    name: "Seplat Energy Plc",
    exchange: "NGX",
    sector: "Energy",
    price: 3450.00,
    change: 85.00,
    changePercent: 2.53,
    isPositive: true,
    high52: 3800.00,
    low52: 1400.00,
    marketCap: "₦2.03T",
    peRatio: 7.4,
    dividendYield: "7.0%",
    badge: "Dollar Earnings",
    about: "Seplat Energy is a leading indigenous oil and gas company dual-listed on the Nigerian Exchange and London Stock Exchange.",
    whyInvestorsLike: [
      "Earnings primarily denominated in US Dollars as an inflation hedge",
      "Quarterly US-dollar dividend payment structure",
      "Key supplier of natural gas to Nigeria's domestic power grid"
    ],
    risksToKnow: [
      "Global crude oil benchmark price volatility",
      "Pipeline maintenance and onshore security factors"
    ]
  }
];
