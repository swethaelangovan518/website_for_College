import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PageLoaderProps {
  onComplete: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReduced ? 150 : 1450;

    const timer = window.setTimeout(() => {
      setVisible(false);
      window.setTimeout(onComplete, 420);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090446] text-white overflow-hidden"
          aria-label="Loading ICECE 2027"
        >
          {/* Ambient glow rings */}
          <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-40" />
          <motion.div
            animate={{ scale: [0.95, 1.1, 0.95], opacity: [0.22, 0.38, 0.22] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-[#FD6B31]/20 blur-3xl"
          />

          {/* Framed Monogram */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="px-4 py-1.5 border border-[#FFA600]/60 text-[#FFA600] text-[11px] font-secondary font-semibold tracking-[0.28em] uppercase mb-5 shadow-[0_0_24px_rgba(255,166,0,0.2)]">
              Pallavan College of Engineering
            </div>

            <div className="flex items-center gap-1.5 font-display text-4xl sm:text-6xl font-bold tracking-tight">
              {'ICECE'.split('').map((ch, idx) => (
                <motion.span
                  key={ch + idx}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.1 + idx * 0.07,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-white"
                >
                  {ch}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-[#FD6B31] ml-2"
              >
                2027
              </motion.span>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.45 }}
              className="mt-3 text-[11px] sm:text-xs font-secondary uppercase tracking-[0.24em] text-[#E6F8F9]/75"
            >
              Department of Electronics & Communication Engineering
            </motion.p>

            {/* Progress bar */}
            <div className="mt-8 w-56 h-[2px] bg-white/15 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-gradient-to-r from-[#FFA600] via-[#FD6B31] to-[#22C7D6]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
