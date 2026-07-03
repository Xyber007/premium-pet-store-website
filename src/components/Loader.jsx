import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onFinished }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(() => {
              document.body.style.overflow = 'unset';
              onFinished();
            }, 600);
          }, 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 120);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = 'unset';
    };
  }, [onFinished]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ 
            y: '-100%', 
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary-900 text-luxury-50"
        >
          <div className="relative flex flex-col items-center max-w-xs px-6">
            {/* Animated Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="w-20 h-20 mb-6"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" className="w-full h-full">
                <path d="M50 82C50 82 20 62 20 40C20 25 32 15 45 22C50 25 50 25 50 25C50 25 50 25 55 22C68 15 80 25 80 40C80 62 50 82 50 82Z" stroke="#c97d5b" strokeWidth="4" strokeLinejoin="round" />
                <circle cx="34" cy="40" r="5" fill="#c97d5b" />
                <circle cx="45" cy="30" r="5.5" fill="#c97d5b" />
                <circle cx="55" cy="30" r="5.5" fill="#c97d5b" />
                <circle cx="66" cy="40" r="5" fill="#c97d5b" />
                <path d="M50 48C45 48 40 52 40 58C40 64 45 68 50 68C55 68 60 64 60 58C60 52 55 48 50 48Z" fill="#c97d5b" opacity="0.85" />
              </svg>
            </motion.div>

            {/* Brand Title */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-serif text-2xl tracking-[0.15em] text-center uppercase mb-1 font-semibold text-luxury-100"
            >
              Paws & Whiskers
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-[9px] tracking-[0.35em] uppercase text-luxury-500 mb-8"
            >
              Luxury Pet Boutique
            </motion.p>

            {/* Premium Loader Bar */}
            <div className="w-48 h-[2px] bg-primary-950 rounded-full overflow-hidden mb-3 relative">
              <motion.div 
                className="h-full bg-gradient-to-r from-luxury-400 to-luxury-500 rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
            
            {/* Loading Percentage */}
            <motion.span 
              className="font-mono text-xs tracking-widest text-luxury-500"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {Math.min(progress, 100)}%
            </motion.span>
          </div>
          
          <div className="absolute bottom-10 text-[9px] tracking-widest text-luxury-600 uppercase">
            Koregaon Park, Pune
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
