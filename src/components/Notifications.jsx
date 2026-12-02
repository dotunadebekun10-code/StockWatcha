import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Bell, TrendingUp, Coins, BookOpen, CheckCheck } from 'lucide-react';

/**
 * Notifications
 * Displays NGX price alerts, dividend announcements, and learning reminders.
 */
export const Notifications = ({ onBack }) => {
  const [filter, setFilter] = useState('All');
  const [items, setItems] = useState([
    {
      id: 1,
      category: 'Price Alerts',
      title: 'DANGCEM up +2.45% today',
      body: 'Dangote Cement Plc reached ₦420.00 on the NGX.',
      time: '15m ago',
      unread: true,
      icon: TrendingUp,
    },
    {
      id: 2,
      category: 'Dividends',
      title: 'GTCO Interim Dividend Announced',
      body: 'Guaranty Trust Holding Co declared an interim dividend of ₦1.00 per share.',
      time: '2h ago',
      unread: true,
      icon: Coins,
    },
    {
      id: 3,
      category: 'Learning',
      title: 'Continue: Understanding Dividends',
      body: 'You are 50% through your Beginner learning path.',
      time: '1d ago',
      unread: false,
      icon: BookOpen,
    },
    {
      id: 4,
      category: 'Price Alerts',
      title: 'MTNN trading near 52-week range',
      body: 'MTN Nigeria Communications is at ₦844.55 (+0.48%).',
      time: '2d ago',
      unread: false,
      icon: Bell,
    },
  ]);

  const filters = ['All', 'Price Alerts', 'Dividends', 'Learning'];

  const filteredItems =
    filter === 'All' ? items : items.filter((item) => item.category === filter);

  const markAllRead = () => {
    setItems((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.22, ease: 'easeInOut' }}
      className="min-h-screen bg-[#F7FAF9] pb-24 pt-6 px-4 sm:px-6 max-w-[440px] mx-auto"
      data-name="Notifications"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="w-10 h-10 rounded-xl bg-white border border-[#E3EAE6] flex items-center justify-center text-[#17211D] hover:bg-[#F3FAF7] transition-colors cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[20px] font-bold text-[#17211D] tracking-tight">
            Notifications
          </h1>
        </div>

        <button
          type="button"
          onClick={markAllRead}
          className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#009966] hover:underline cursor-pointer"
        >
          <CheckCheck className="w-4 h-4" />
          <span>Mark all read</span>
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-5 no-scrollbar">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              filter === f
                ? 'bg-[#009966] text-white shadow-sm'
                : 'bg-white text-[#414D48] border border-[#E3EAE6] hover:bg-[#F3FAF7]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Notification Cards */}
      <div className="flex flex-col gap-3">
        {filteredItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.id}
              onClick={() =>
                setItems((prev) =>
                  prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
                )
              }
              className={`bg-white border rounded-2xl p-4 shadow-sm flex items-start gap-3.5 cursor-pointer transition-colors ${
                item.unread ? 'border-[#009966]/40' : 'border-[#E3EAE6]'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-[#E6F5F0] text-[#009966] flex items-center justify-center shrink-0">
                <IconComponent className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[14.5px] font-semibold text-[#17211D] truncate">
                    {item.title}
                  </h2>
                  {item.unread && (
                    <span className="w-2 h-2 rounded-full bg-[#009966] shrink-0" />
                  )}
                </div>
                <p className="text-[13px] text-[#414D48] mt-1 leading-snug">
                  {item.body}
                </p>
                <span className="text-[11.5px] text-[#76837D] mt-1.5 block">
                  {item.time}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Notifications;
