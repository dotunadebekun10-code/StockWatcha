import React from 'react';
import { motion } from 'framer-motion';
import {
  User as UserIcon,
  Sliders,
  HelpCircle,
  Info,
  LogOut,
  ArrowRight,
  UserCircle,
  Database,
  FileText,
} from 'lucide-react';

/**
 * Profile (Figma node 2133:13415)
 * Strictly follows Figma layout & copy:
 * - Avatar + Name + Email
 * - Learning Progress Card ("Your learning progress", "3 of 6 lessons complete", "Beginner", progress bar,
 *   "Continue: Understanding Dividends" button, "Change learning path" link)
 * - Individual menu cards: Account Details, Preferences, Help & Support, Data Sources, About StockWatcha, Legal, Logout
 */
export const Profile = ({
  userEmail,
  userLevel = 'Beginner',
  onSignOut,
  onOpenPreferences,
  onOpenAccountDetails,
  onOpenLegal,
  onOpenHelp,
  onOpenDataSources,
  onOpenExperienceLevel,
  onOpenAbout,
  onContinueLesson,
  completedCount = 0,
}) => {
  const displayName = userEmail ? userEmail.split('@')[0] : 'Investor';
  const displayEmail = userEmail || 'investor@stockwatcha.com';

  const menuItems = [
    {
      title: 'Account Details',
      subtitle: 'Manage your personal information and keep your profile up to date.',
      icon: UserCircle,
      onClick: onOpenAccountDetails,
    },
    {
      title: 'Preferences',
      subtitle: 'Manage your notifications, theme, and display options',
      icon: Sliders,
      onClick: onOpenPreferences,
    },
    {
      title: 'Help & Support',
      subtitle: 'Get help or send feedback',
      icon: HelpCircle,
      onClick: onOpenHelp,
    },
    {
      title: 'Data Sources',
      subtitle: 'Understand where information comes from',
      icon: Database,
      onClick: onOpenDataSources,
    },
    {
      title: 'About StockWatcha',
      subtitle: 'About the product',
      icon: Info,
      onClick: onOpenAbout,
    },
    {
      title: 'Legal',
      subtitle: 'Terms, privacy and disclaimer',
      icon: FileText,
      onClick: onOpenLegal,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="min-h-screen bg-[#F7FAF9] pb-28 pt-6 px-4 sm:px-6 max-w-[440px] mx-auto"
      data-node-id="2133:13415"
      data-name="Profile"
    >
      {/* User Header */}
      <div className="flex items-center gap-3.5 mb-5">
        <div className="w-[50px] h-[50px] rounded-full bg-[#E6F5F0] text-[#009966] flex items-center justify-center border border-[#009966]/20 shrink-0">
          <UserIcon className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <h1 className="text-[17px] font-semibold text-[#17211D] leading-tight truncate">
            {displayName}
          </h1>
          <p className="text-[13.5px] text-[#76837D] mt-0.5 truncate">
            {displayEmail}
          </p>
        </div>
      </div>

      {/* Learning Progress Card */}
      <div className="bg-white border border-[#E3EAE6] rounded-2xl p-5 mb-5 shadow-sm">
        <div className="flex items-start justify-between mb-3.5">
          <div>
            <h2 className="text-[14px] font-semibold text-[#17211D]">
              Your learning progress
            </h2>
            <p className="text-[12.5px] text-[#76837D] mt-0.5">
              {completedCount} of 8 lessons complete
            </p>
          </div>
          <span className="text-[12px] font-semibold text-[#009966] bg-[#E6F5F0] px-2.5 py-0.5 rounded-full">
            {userLevel}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-[9px] bg-[#EBF0EE] rounded-full overflow-hidden mb-5">
          <div className="h-full bg-[#009966] rounded-full" style={{ width: `${(completedCount / 8) * 100}%` }} />
        </div>

        {/* Continue Button */}
        <button
          type="button"
          onClick={onContinueLesson}
          className="w-full h-[40px] bg-[#009966] hover:bg-[#008055] text-white text-[13.5px] font-semibold rounded-xl transition-colors cursor-pointer mb-3"
        >
          Continue learning
        </button>

        {/* Change learning path */}
        <button
          type="button"
          onClick={onOpenExperienceLevel}
          className="w-full text-center text-[13.5px] font-semibold text-[#009966] hover:underline cursor-pointer"
        >
          Change learning path
        </button>
      </div>

      {/* Menu Cards */}
      <div className="flex flex-col gap-3">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.title}
              type="button"
              onClick={item.onClick}
              className="w-full bg-white border border-[#E3EAE6] rounded-2xl px-5 py-4 flex items-center justify-between gap-3 shadow-sm hover:border-[#009966]/40 transition-all text-left cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <IconComponent className="w-6 h-6 text-[#17211D] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[14.5px] font-semibold text-[#17211D] leading-tight">
                    {item.title}
                  </p>
                  <p className="text-[12px] text-[#76837D] mt-1 leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#76837D] shrink-0" />
            </button>
          );
        })}

        {/* Logout Card */}
        <button
          type="button"
          onClick={onSignOut}
          className="w-full bg-white border border-[#E3EAE6] rounded-2xl px-5 py-4 flex items-center justify-between gap-3 shadow-sm hover:border-[#DC2626]/40 transition-all text-left cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <LogOut className="w-6 h-6 text-[#DC2626] shrink-0" />
            <p className="text-[14.5px] font-semibold text-[#DC2626]">
              Logout
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-[#76837D] shrink-0" />
        </button>
      </div>
    </motion.div>
  );
};

export default Profile;
