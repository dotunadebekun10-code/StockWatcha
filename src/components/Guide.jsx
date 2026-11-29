import React, { useState } from 'react';
import { BookOpen, TrendingUp, BarChart3, ShieldCheck, Coins, Layers, Compass, Check } from 'lucide-react';

/**
 * Guide (Guide Page for Beginners)
 * Strictly follows Figma node 2151:28833:
 * - Segmented toggle: "Beginner Path" (badge 7) | "Intermediate Path"
 * - Vertical list of lesson cards with title, supporting text, and right-side illustration box
 * - Tapping a card opens the lesson reader (GuideExpanded)
 */
export const Guide = ({ onOpenLesson, onSwitchToIntermediate }) => {
  const [learningPath, setLearningPath] = useState('beginner');

  const beginnerCards = [
    {
      id: 0,
      title: 'Understanding the Stock Market',
      subtitle: 'The stock market is where investors buy and sell shares in publicly listed companies',
      icon: TrendingUp,
    },
    {
      id: 1,
      title: 'Simple Steps to Research a company Before You Invest',
      subtitle: 'Invest without research is like starting a journey without a map.',
      icon: Compass,
    },
    {
      id: 2,
      title: 'Understanding Company Financials',
      subtitle: 'Starting your investing journey safely is not about perfection. It is about making research, patience and having a clear plan.',
      icon: BarChart3,
    },
    {
      id: 0,
      title: 'How Dividends Work in Nigeria',
      subtitle: 'Learn how companies share profits with shareholders on the NGX.',
      icon: Coins,
    },
    {
      id: 1,
      title: 'Managing Risk & Market Volatility',
      subtitle: 'Understand inflation, interest rates, and how diversification protects your portfolio.',
      icon: ShieldCheck,
    },
    {
      id: 2,
      title: 'Building Your First Watchlist',
      subtitle: 'Track companies you understand before committing your capital.',
      icon: Layers,
    },
    {
      id: 0,
      title: 'NGX & CSCS Explained',
      subtitle: 'How the Nigerian Exchange and Central Securities Clearing System work together.',
      icon: BookOpen,
    },
  ];

  return (
    <div
      className="min-h-screen bg-[#F7FAF9] pb-24 pt-6 px-4 sm:px-6 max-w-[440px] mx-auto"
      data-node-id="2151:28833"
      data-name="Guide Page for Beginners"
    >
      {/* Page Header */}
      <div className="mb-5">
        <h1 className="text-[20px] font-bold text-[#17211D] leading-tight">
          Your Learning Journey
        </h1>
        <p className="text-[14px] text-[#76837D] mt-1">
          Start from the basics and build confidence
        </p>
      </div>

      {/* Current Learning Path Banner */}
      <div className="bg-[#E6F5F0] border border-[#009966]/20 rounded-xl px-3.5 h-[42px] flex items-center gap-2.5 mb-4">
        <div className="w-[22px] h-[22px] rounded-full bg-[#009966] flex items-center justify-center shrink-0">
          <Check className="w-3 h-3 text-white stroke-[2.5]" />
        </div>
        <span className="text-[13.5px] font-medium text-[#17211D]">
          Your current learning path: <span className="font-semibold text-[#006B48]">Beginner</span>
        </span>
      </div>

      {/* Segmented Path Toggle */}
      <div className="bg-white border border-[#E3EAE6] p-1 rounded-xl flex items-center mb-6 shadow-sm">
        <button
          type="button"
          onClick={() => setLearningPath('beginner')}
          className={`flex-1 py-2 px-3 rounded-lg text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            learningPath === 'beginner'
              ? 'bg-[#009966] text-white shadow-sm'
              : 'text-[#76837D] hover:text-[#17211D]'
          }`}
        >
          <span>Beginner Path</span>
          <span
            className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center ${
              learningPath === 'beginner'
                ? 'bg-white/20 text-white'
                : 'bg-[#E6F5F0] text-[#009966]'
            }`}
          >
            7
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setLearningPath('intermediate');
            if (onSwitchToIntermediate) onSwitchToIntermediate();
          }}
          className={`flex-1 py-2 px-3 rounded-lg text-[13.5px] font-semibold transition-all cursor-pointer ${
            learningPath === 'intermediate'
              ? 'bg-[#009966] text-white shadow-sm'
              : 'text-[#76837D] hover:text-[#17211D]'
          }`}
        >
          Intermediate Path
        </button>
      </div>

      {/* Lesson Cards List */}
      <div className="flex flex-col gap-4">
        {beginnerCards.map((card, index) => {
          const IconComponent = card.icon;
          return (
            <div
              key={index}
              onClick={() => onOpenLesson && onOpenLesson(card.id)}
              className="bg-white border border-[#E3EAE6] rounded-2xl p-4 sm:p-5 shadow-sm hover:border-[#009966]/40 hover:shadow-md transition-all cursor-pointer flex items-center justify-between gap-4 min-h-[140px]"
            >
              <div className="flex-1 min-w-0">
                <h2 className="text-[16px] font-semibold text-[#17211D] leading-snug mb-2">
                  {card.title}
                </h2>
                <p className="text-[12.5px] text-[#76837D] leading-relaxed line-clamp-3">
                  {card.subtitle}
                </p>
              </div>

              <div className="w-[100px] h-[84px] rounded-xl bg-[#E6F5F0] flex items-center justify-center shrink-0">
                <IconComponent className="w-9 h-9 text-[#009966]" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Guide;
