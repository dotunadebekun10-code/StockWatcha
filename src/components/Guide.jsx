import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  TrendingUp,
  BarChart3,
  ShieldCheck,
  Coins,
  LineChart,
  Compass,
  Check,
  Settings,
} from 'lucide-react';

/**
 * Guide (Guide Page for Beginners)
 * Strictly follows Figma node 2151:28833:
 * - Header: "Your Learning Journey" + "Start from the basics and build confidence" + Settings icon
 * - Status pill: Checkmark + "Your current learning path: Beginner"
 * - Segmented toggle: "Beginner Path" (badge 7) | "Intermediate Path"
 * - Exact 7 lesson cards from Figma 2151:28833
 * - Tapping a card opens the lesson reader (GuideExpanded)
 */
export const Guide = ({ onOpenLesson, onOpenSettings, onSwitchToIntermediate }) => {
  const [learningPath, setLearningPath] = useState('beginner');

  const beginnerCards = [
    {
      moduleIndex: 0,
      title: 'Understanding the Stock Market',
      subtitle:
        'The stock market is where investors buy and sell shares in publicly listed companies',
      icon: TrendingUp,
    },
    {
      moduleIndex: 1,
      title: 'Simple Steps to Research a company Before You Invest',
      subtitle: 'Invest without research is like starting a journey without a map.',
      icon: Compass,
    },
    {
      moduleIndex: 2,
      title: 'Understanding Company Financials',
      subtitle:
        'Starting your investing journey safely is not about perfection. It is about making research, patience and having a clear plan.',
      icon: BarChart3,
    },
    {
      moduleIndex: 3,
      title: 'Understanding Dividends',
      subtitle:
        'Find out how dividends work, how they’re calculated and why they aren’t guaranteed.',
      icon: Coins,
    },
    {
      moduleIndex: 4,
      title: 'The Basics of Risk and Reward in Investing',
      subtitle: 'Investing is all about balancing risk and reward',
      icon: ShieldCheck,
    },
    {
      moduleIndex: 2,
      title: 'Reading Stock Prices and Market Data',
      subtitle:
        'Learn how to interpret share prices, daily movements and the 52-week range.',
      icon: LineChart,
    },
    {
      moduleIndex: 0,
      title: 'Building Confidence as a New Investor',
      subtitle:
        'Starting your investing journey can feel exciting, but also a little intimidating',
      icon: BookOpen,
    },
  ];

  return (
    <div
      className="min-h-screen bg-[#F7FAF9] pb-24 pt-6 px-4 sm:px-6 max-w-[440px] mx-auto"
      data-node-id="2151:28833"
      data-name="Guide Page for Begineers"
    >
      {/* Page Header + Settings */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <div>
          <h1 className="text-[20px] font-bold text-[#17211D] leading-tight">
            Your Learning Journey
          </h1>
          <p className="text-[14px] text-[#76837D] mt-1">
            Start from the basics and build confidence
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
      <div className="bg-white border border-[#E3EAE6] p-1 rounded-xl flex items-center mb-6 shadow-sm relative">
        <button
          type="button"
          onClick={() => setLearningPath('beginner')}
          className={`relative z-10 flex-1 py-2 px-3 rounded-lg text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            learningPath === 'beginner'
              ? 'text-white'
              : 'text-[#76837D] hover:text-[#17211D]'
          }`}
        >
          {learningPath === 'beginner' && (
            <motion.div
              layoutId="guidePathPill"
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              className="absolute inset-0 bg-[#009966] rounded-lg shadow-sm -z-10"
            />
          )}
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
          className={`relative z-10 flex-1 py-2 px-3 rounded-lg text-[13.5px] font-semibold transition-colors cursor-pointer ${
            learningPath === 'intermediate'
              ? 'text-white'
              : 'text-[#76837D] hover:text-[#17211D]'
          }`}
        >
          {learningPath === 'intermediate' && (
            <motion.div
              layoutId="guidePathPill"
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              className="absolute inset-0 bg-[#009966] rounded-lg shadow-sm -z-10"
            />
          )}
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

export default Guide;
