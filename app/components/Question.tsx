'use client';

import { useState, useEffect } from 'react';

interface QuestionProps {
  onYes: () => void;
}

export default function Question({ onYes }: QuestionProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noButtonText, setNoButtonText] = useState('No');
  const [showTyping, setShowTyping] = useState(false);
  const noTexts = ['are you sure?', 'hehe nope', 'that tickles', 'No'];

  useEffect(() => {
    // Trigger typing animation
    setTimeout(() => setShowTyping(true), 300);
  }, []);

  const handleNoHover = () => {
    // Move button to random position
    const maxX = 200;
    const maxY = 100;
    const randomX = (Math.random() - 0.5) * maxX;
    const randomY = (Math.random() - 0.5) * maxY;
    
    setNoButtonPosition({ x: randomX, y: randomY });
    
    // Change text
    const randomText = noTexts[Math.floor(Math.random() * noTexts.length)];
    setNoButtonText(randomText);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-[#FFF8DC] via-[#FFB6C1] to-[#E6E6FA]">
      <div className="relative z-10 text-center px-6 w-full max-w-2xl">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border-4 border-white animate-[fadeIn_0.5s_ease-in]">
          <div className="mb-12">
            <h2 
              className={`text-2xl md:text-4xl font-bold text-[#FF69B4] ${
                showTyping ? 'animate-[fadeIn_1s_ease-in]' : 'opacity-0'
              }`}
            >
              Would you like to go on a date with me?
            </h2>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative min-h-[120px]">
            {/* YES Button */}
            <button
              onClick={onYes}
              className="px-12 py-6 bg-gradient-to-r from-[#FFB6C1] to-[#FFC0CB] text-white rounded-full text-xl md:text-2xl font-bold shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 z-10"
              style={{ animation: 'pulse-soft 2s ease-in-out infinite' }}
            >
              YES! 💖
            </button>

            {/* NO Button */}
            <button
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              className="px-4 py-2 bg-gray-300 text-gray-600 rounded-full text-xs font-medium shadow-sm hover:shadow-md transition-all duration-200 absolute"
              style={{
                transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                transition: 'transform 0.3s ease-out',
              }}
            >
              {noButtonText}
            </button>
          </div>

          <p className="mt-8 text-sm text-gray-500 italic">
            (Hint: The YES button is much easier to click 😊)
          </p>
        </div>
      </div>
    </div>
  );
}
