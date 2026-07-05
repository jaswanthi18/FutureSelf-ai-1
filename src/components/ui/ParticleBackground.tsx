'use client';

import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

export default function ParticleBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const colors = [
      'rgba(139, 92, 246, 0.3)',
      'rgba(59, 130, 246, 0.3)',
      'rgba(6, 182, 212, 0.3)',
      'rgba(236, 72, 153, 0.2)',
    ];

    const generated: Particle[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    setParticles(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            animation: `particle-float ${p.duration}s ease-in-out ${p.delay}s infinite`,
            filter: `blur(${p.size > 3 ? 2 : 1}px)`,
          }}
        />
      ))}
      {/* Large ambient blobs */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full animate-glow-pulse"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08), transparent 70%)',
          top: '10%',
          left: '20%',
        }}
      />
      <div
        className="absolute w-[500px] h-[500px] rounded-full animate-glow-pulse"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.06), transparent 70%)',
          bottom: '10%',
          right: '10%',
          animationDelay: '1s',
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full animate-glow-pulse"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.05), transparent 70%)',
          top: '50%',
          left: '50%',
          animationDelay: '2s',
        }}
      />
    </div>
  );
}
