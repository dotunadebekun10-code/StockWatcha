import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Circle, CheckCircle2, Trash2 } from 'lucide-react';

const DELETE_REASONS = [
  "I don't know how to use StockWatcha",
  "I already have an account on StockWatcha",
  "Prefer not to say",
  "Others(please specify)",
];

const pageVariants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } },
  exit: { opacity: 0, x: -40, transition: { duration: 0.2 } },
};

/**
 * AccountDeleteModal (Figma nodes 1981:5799 & 1981:6038)
 * Strictly follows Figma element-for-element, text-for-text:
 * - Step 1 (1981:5799): "Tell us why you are deleting your account" + 4 exact options + "State your reason" + "Delete Account" CTA
 * - Step 2 (1981:6038): Trashbin icon, "Delete Account", "You’re about to delete your account \n This action can not be undone once entered", "Delete Account", "Cancel"
 */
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
            className="flex flex-col flex-1 overflow-y-auto max-w-[440px] w-full mx-auto"
          >
            {/* Header */}
            <div className="flex items-center gap-4 px-5 pt-10 pb-4">
              <button
                type="button"
                onClick={onBack}
                className="p-1 -ml-1 text-[#17211D] hover:opacity-70 transition-opacity cursor-pointer"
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
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedReason(idx)}
                      className={`flex items-center gap-4 w-full px-4 py-4 rounded-[11.6px] text-left transition-colors cursor-pointer ${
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
                    className="flex flex-col gap-1 mt-1"
                  >
                    <label className="text-[15px] text-[#17211D] font-normal">
                      State your reason
                    </label>
                    <textarea
                      value={customReason}
                      onChange={(e) => setCustomReason(e.target.value)}
                      rows={4}
                      className="w-full bg-white rounded-[16px] border border-[#E3EAE6] px-4 py-3 text-[15px] text-[#17211D] resize-none focus:outline-none focus:ring-2 focus:ring-[#009966]/30"
                    />
                  </motion.div>
                )}
              </div>

              <div className="flex-1" />

              {/* CTA */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleContinue}
                disabled={!canProceed}
                className={`w-full h-[53px] rounded-[11px] flex items-center justify-center text-[18px] font-medium transition-opacity cursor-pointer ${
                  canProceed
                    ? 'bg-[#006B48] text-[#F7FAF9]'
                    : 'bg-[#E3EAE6] text-[#76837D] cursor-not-allowed'
                }`}
              >
                Delete Account
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === 'confirm' && (
          <motion.div
            key="confirm"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="flex-1 flex items-center justify-center px-5 bg-black/40 backdrop-blur-xs"
            data-node-id="1981:6038"
            data-name="Delete Account"
          >
            <div className="w-full max-w-[360px] bg-white rounded-[20px] p-6 shadow-xl flex flex-col items-center text-center">
              {/* Trashbin icon */}
              <div className="w-[61px] h-[61px] rounded-full bg-red-50 flex items-center justify-center mb-6">
                <Trash2 className="w-7 h-7 text-[#DC2626]" />
              </div>

              <h2 className="text-[20px] font-semibold text-[#17211D] leading-tight mb-3">
                Delete Account
              </h2>
              <p className="text-[14px] text-[#76837D] leading-[22px] mb-7">
                You’re about to delete your account
                <br />
                This action can not be undone once entered
              </p>

              <div className="w-full flex flex-col gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleDelete}
                  className="w-full h-[43px] rounded-[11px] bg-[#DC2626] flex items-center justify-center text-[15px] font-medium text-white cursor-pointer"
                >
                  Delete Account
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setStep('reason')}
                  className="w-full h-[45px] rounded-[11px] bg-[#E6F5F0] flex items-center justify-center text-[15px] font-medium text-[#006B48] cursor-pointer"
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
