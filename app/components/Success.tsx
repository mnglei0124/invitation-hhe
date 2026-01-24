'use client';

import { useState, useEffect } from 'react';
import FloatingHearts from './FloatingHearts';
import ConfettiAnimation from './ConfettiAnimation';

export default function Success() {
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    // Stop confetti after 3 seconds
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-[#FFB6C1] via-[#FFDAB9] to-[#E6E6FA]">
      <FloatingHearts count={20} />
      {showConfetti && <ConfettiAnimation />}
      
      <div className="relative z-10 text-center px-6 w-full max-w-2xl">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border-4 border-white animate-[fadeIn_0.5s_ease-in]">
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-[#FF69B4] animate-[bounce-soft_1s_ease-in-out_3]">
              Yay!!! 💖
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-[#FF69B4] mb-8">
              It&apos;s a date!
            </h2>
          </div>

          <div className="bg-gradient-to-r from-[#FFB6C1]/30 to-[#E6E6FA]/30 rounded-2xl p-6 mb-8">
            <div className="text-6xl mb-4 animate-[bounce-soft_2s_ease-in-out_infinite]">
              📅
            </div>
            <p className="text-2xl md:text-3xl font-bold text-[#FF1493]">
              February 1, 2026
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-xl md:text-2xl text-gray-700 font-medium">
              I&apos;ll be looking forward to seeing you 🌸
            </p>
            
            <div className="pt-6">
              <p className="text-sm text-gray-500 italic">
                Save the date! ✨
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            <span className="text-3xl animate-[float_2s_ease-in-out_infinite]">💕</span>
            <span className="text-3xl animate-[float_2s_ease-in-out_0.5s_infinite]">✨</span>
            <span className="text-3xl animate-[float_2s_ease-in-out_1s_infinite]">💖</span>
          </div>
        </div>
      </div>
    </div>
  );
}
