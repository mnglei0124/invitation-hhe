'use client';

import { useEffect, useState } from 'react';

export default function ConfettiAnimation() {
  const [confetti, setConfetti] = useState<Array<{
    id: number;
    left: string;
    delay: string;
    color: string;
    rotation: string;
  }>>([]);

  useEffect(() => {
    const colors = ['#FFB6C1', '#FFDAB9', '#E6E6FA', '#FFC0CB', '#F0FFF0', '#F0F8FF'];
    const pieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 0.5}s`,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: `${Math.random() * 360}deg`,
    }));
    setConfetti(pieces);

    // Cleanup after animation
    const timer = setTimeout(() => {
      setConfetti([]);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute w-2 h-2 rounded-sm"
          style={{
            left: piece.left,
            top: '-10px',
            backgroundColor: piece.color,
            animation: `confetti-fall 3s linear ${piece.delay} forwards`,
            transform: `rotate(${piece.rotation})`,
          }}
        />
      ))}
    </div>
  );
}
