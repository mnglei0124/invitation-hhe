'use client';

import FloatingHearts from './FloatingHearts';

interface WelcomeProps {
  onNext: () => void;
}

export default function Welcome({ onNext }: WelcomeProps) {
  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-[#FFB6C1] via-[#FFDAB9] to-[#E6E6FA]">
      <FloatingHearts count={12} />
      
      <div className="relative z-10 text-center px-6 animate-[fadeIn_1s_ease-in]">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 max-w-md mx-auto border-4 border-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 text-[#FF69B4]">
            Hey… I made something just for you
          </h1>
          
          <button
            onClick={onNext}
            className="mt-8 px-8 py-4 bg-gradient-to-r from-[#FFB6C1] to-[#FFC0CB] text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
            style={{ animation: 'bounce-soft 2s ease-in-out infinite' }}
          >
            Tap gently ✨
          </button>
        </div>
      </div>
    </div>
  );
}
