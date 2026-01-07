'use client';

import { useState, useEffect } from 'react';

interface MiniGameProps {
  onComplete: () => void;
}

interface Heart {
  id: number;
  x: number;
  y: number;
}

export default function MiniGame({ onComplete }: MiniGameProps) {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [collected, setCollected] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [mounted, setMounted] = useState(false);
  const goal = 5;

  useEffect(() => {
    setMounted(true);
    // Generate initial hearts only on client-side
    const initialHearts: Heart[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 80 + 10,
      y: Math.random() * 70 + 10,
    }));
    setHearts(initialHearts);
  }, []);

  useEffect(() => {
    if (collected >= goal) {
      setShowMessage(true);
    }
  }, [collected]);

  const handleHeartClick = (id: number) => {
    setHearts(hearts.filter(h => h.id !== id));
    setCollected(prev => prev + 1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-[#E6E6FA] via-[#FFF8DC] to-[#F0F8FF]">
      <div className="relative z-10 text-center px-6 w-full max-w-2xl">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border-4 border-white">
          {!showMessage ? (
            <>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#FF69B4]">
                Catch the hearts! 💕
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                {collected} / {goal} hearts collected
              </p>
              
              <div className="relative h-64 md:h-80 bg-gradient-to-br from-[#FFB6C1]/20 to-[#E6E6FA]/20 rounded-2xl overflow-hidden">
                {hearts.map((heart) => (
                  <button
                    key={heart.id}
                    onClick={() => handleHeartClick(heart.id)}
                    className="absolute text-4xl md:text-5xl cursor-pointer hover:scale-125 transition-transform duration-200 active:scale-95"
                    style={{
                      left: `${heart.x}%`,
                      top: `${heart.y}%`,
                      animation: 'float 3s ease-in-out infinite',
                    }}
                  >
                    💖
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#FF69B4]">
                That was fun… can I ask you something?
              </h2>
              
              <button
                onClick={onComplete}
                className="mt-4 px-8 py-4 bg-gradient-to-r from-[#FFDAB9] to-[#FFB6C1] text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Okay 😊
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
