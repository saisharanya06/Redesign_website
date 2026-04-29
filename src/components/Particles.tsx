import { useMemo } from "react";

interface ParticlesProps {
  count?: number;
  className?: string;
}

const Particles = ({ count = 40, className = "" }: ParticlesProps) => {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2.5 + 0.8,
        delay: Math.random() * 6,
        duration: Math.random() * 6 + 5,
        gold: Math.random() > 0.4,
      })),
    [count]
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.gold ? "hsl(46 90% 70%)" : "hsl(252 80% 75%)",
            boxShadow: p.gold
              ? "0 0 8px hsl(46 90% 70% / 0.9), 0 0 16px hsl(46 90% 65% / 0.5)"
              : "0 0 8px hsl(252 90% 75% / 0.9)",
            animation: `float-particle ${p.duration}s ease-in-out ${p.delay}s infinite`,
            opacity: 0.6,
          }}
        />
      ))}
    </div>
  );
};

export default Particles;
