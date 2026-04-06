import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, ChevronRight, Bell, MessageSquare, Play } from "lucide-react";

interface iOSNotificationProps {
  onTap: () => void;
}

export function iOSNotification({ onTap }: iOSNotificationProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed top-4 left-0 right-0 z-[100] px-4">
      <AnimatePresence>
        {!isExpanded ? (
          // Collapsed Notification
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={() => setIsExpanded(true)}
            className="w-full max-w-[400px] mx-auto bg-white/80 backdrop-blur-xl rounded-[28px] shadow-2xl border border-white/20 p-4 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <Leaf className="text-white" size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <span className="text-xs font-semibold text-neutral-800 uppercase tracking-tight">At Metro Zoo</span>
                  <span className="text-[10px] text-neutral-500 font-medium">Just now</span>
                </div>
                <h4 className="text-sm font-semibold text-neutral-900 truncate">Hey Grace — beautiful day!</h4>
                <p className="text-sm text-neutral-600 line-clamp-1">There's a family conservation event your kids would love...</p>
              </div>
            </div>
          </motion.div>
        ) : (
          // Expanded Notification
          <motion.div
            layoutId="notification"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-[400px] mx-auto bg-white/90 backdrop-blur-2xl rounded-[32px] shadow-2xl border border-white/30 overflow-hidden"
          >
            <div className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-[14px] flex items-center justify-center shadow-lg">
                  <Leaf className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-[17px] font-bold text-neutral-900">At Metro Zoo & Aquarium</h3>
                  <p className="text-sm font-medium text-neutral-500">Membership Assistant</p>
                </div>
              </div>
              
              <div className="bg-neutral-50/50 rounded-2xl p-4 mb-5 border border-neutral-100/50">
                <p className="text-[16px] leading-snug text-neutral-900 font-medium">
                  Hey Grace — it’s a beautiful day today. There’s a family conservation event your kids would love at Metro Zoo & Aquarium.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                <button 
                  onClick={() => {
                    setIsVisible(false);
                    onTap();
                  }}
                  className="w-full py-4 bg-green-600 text-white rounded-2xl text-[17px] font-bold shadow-lg shadow-green-600/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  View Details
                  <ChevronRight size={18} />
                </button>
                <button 
                  onClick={() => setIsExpanded(false)}
                  className="w-full py-4 bg-neutral-100 text-neutral-900 rounded-2xl text-[17px] font-semibold active:scale-[0.98] transition-all"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
