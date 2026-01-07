'use client';

interface FloatingHeartsProps {
  count?: number;
}

export default function FloatingHearts({ count = 15 }: FloatingHeartsProps) {
  const hearts = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${5 + Math.random() * 3}s`,
    size: `${20 + Math.random() * 20}px`,
  }));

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
