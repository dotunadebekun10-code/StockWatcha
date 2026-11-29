import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Circle, CheckCircle2, AlertTriangle } from 'lucide-react';

const DELETE_REASONS = [
  "I don't know how to use StockWatcha",
  "I already have an account on StockWatcha",
  "Prefer not to say",
  "Others (please specify)",
];

const pageVariants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } },
  exit: { opacity: 0, x: -40, transition: { duration: 0.2 } },
};

export default function AccountDeleteModal({ onBack, onDeleteConfirmed }) {
  const [step, setStep] = useState('reason'); // 'reason' | 'confirm'
  const [selectedReason, setSelectedReason] = useState(null);
  const [customReason, setCustomReason] = useState('');

  const canProceed = selectedReason !== null;

  const handleContinue = () => {
    if (!canProceed) return;
    setStep('confirm');
  };

  const handleDelete = () => {
    if (onDeleteConfirmed) onDeleteConfirmed();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#F7FAF9] flex flex-col">
      <AnimatePresence mode="wait">
        {step === 'reason' && (
          <motion.div
            key="reason"
            {...pageVariants}
            className="flex flex-col flex-1 overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center gap-4 px-5 pt-14 pb-4">
              <button
                onClick={onBack}
                className="p-1 -ml-1 text-[#17211D] hover:opacity-70 transition-opacity"
                aria-label="Back"
              >
                <ArrowLeft size={22} />
              </button>
            </div>

            <div className="px-5 pb-8 flex-1 flex flex-col gap-8">
              {/* Title */}
              <div>
                <h1 className="text-[24px] font-semibold text-[#17211D] leading-[33px]">
                  Tell us why you are deleting your account
                </h1>
              </div>

              {/* Reason list */}
              <div className="flex flex-col gap-3">
                {DELETE_REASONS.map((reason, idx) => {
                  const isSelected = selectedReason === idx;
                  return (
                    <motion.button
                      key={idx}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedReason(idx)}
                      className={`flex items-center gap-4 w-full px-4 py-4 rounded-[11.6px] text-left transition-colors ${
                        isSelected
                          ? 'bg-[rgba(220,252,231,0.7)]'
                          : 'bg-[rgba(243,244,246,0.8)]'
                      }`}
                    >
                      {isSelected ? (
                        <CheckCircle2 size={20} className="text-[#009966] shrink-0" />
                      ) : (
                        <Circle size={20} className="text-[#5B6862] shrink-0" />
                      )}
                      <span className="text-[15px] text-[#76837D] font-normal leading-[19.4px]">
                        {reason}
                      </span>
                    </motion.button>
                  );
                })}

                {/* Custom reason textarea */}
                {selectedReason === 3 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="flex flex-col gap-1"
                  >
                    <label className="text-[15px] text-[#17211D] font-normal">
                      State your reason
                    </label>
                    <textarea
                      value={customReason}
                      onChange={(e) => setCustomReason(e.target.value)}
                      placeholder="Tell us more..."
                      rows={4}
                      className="w-full bg-white rounded-[16px] border border-[#E3EAE6] px-4 py-3 text-[15px] text-[#17211D] placeholder:text-[#76837D] resize-none focus:outline-none focus:ring-2 focus:ring-[#009966]/30"
                    />
                  </motion.div>
                )}
              </div>

              {/* Spacer */}
              <div className="flex-1" />

              {/* CTA */}
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleContinue}
                disabled={!canProceed}
                className={`w-full h-[53px] rounded-[11px] flex items-center justify-center text-[18px] font-medium transition-opacity ${
                  canProceed
                    ? 'bg-[#006B48] text-[#F7FAF9]'
                    : 'bg-[#E3EAE6] text-[#76837D] cursor-not-allowed'
                }`}
              >
                Continue
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === 'confirm' && (
          <motion.div
            key="confirm"
            {...pageVariants}
            className="flex flex-col flex-1 overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center gap-4 px-5 pt-14 pb-4">
              <button
                onClick={() => setStep('reason')}
                className="p-1 -ml-1 text-[#17211D] hover:opacity-70 transition-opacity"
                aria-label="Back"
              >
                <ArrowLeft size={22} />
              </button>
            </div>

            <div className="px-5 pb-8 flex-1 flex flex-col gap-8">
              {/* Warning icon */}
              <div className="flex flex-col items-center gap-5 pt-6">
                <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center">
                  <AlertTriangle size={40} className="text-red-500" />
                </div>
                <div className="text-center">
                  <h1 className="text-[24px] font-semibold text-[#17211D] leading-[33px] mb-3">
                    Delete Account?
                  </h1>
                  <p className="text-[15px] text-[#76837D] leading-[22px]">
                    This action is permanent and cannot be undone. All your data, watchlists, and progress will be permanently deleted.
                  </p>
                </div>
              </div>

              {/* What you'll lose */}
              <div className="bg-red-50 rounded-[16px] p-4 flex flex-col gap-3">
                <p className="text-[13px] font-semibold text-red-700 uppercase tracking-wide">
                  You will lose
                </p>
                {[
                  'All your saved watchlists',
                  'Your learning progress in Guide',
                  'Personalized stock recommendations',
                  'Your account history and preferences',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-red-500 mt-0.5">•</span>
                    <span className="text-[14px] text-red-700">{item}</span>
                  </div>
                ))}
              </div>

              {/* Spacer */}
              <div className="flex-1" />

              {/* CTAs */}
              <div className="flex flex-col gap-3">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleDelete}
                  className="w-full h-[53px] rounded-[11px] bg-[#DC2626] flex items-center justify-center text-[18px] font-medium text-white"
                >
                  Delete Account
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={onBack}
                  className="w-full h-[53px] rounded-[11px] bg-[#E6F5F0] flex items-center justify-center text-[18px] font-medium text-[#006B48]"
                >
                  Cancel
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
