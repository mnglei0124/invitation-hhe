'use client';

import { useState, useEffect } from 'react';

interface FloatingHeartsProps {
  count?: number;
}

interface Heart {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: string;
}

export default function FloatingHearts({ count = 15 }: FloatingHeartsProps) {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    // Generate hearts only on client-side to avoid hydration mismatch
    const generatedHearts = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${5 + Math.random() * 3}s`,
      size: `${20 + Math.random() * 20}px`,
    }));
    setHearts(generatedHearts);
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute opacity-30"
          style={{
            left: heart.left,
            bottom: '-50px',
            animation: `float ${heart.duration} ease-in-out ${heart.delay} infinite`,
            fontSize: heart.size,
          }}
        >
          💖
        </div>
      ))}
    </div>
  );
}
