'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'purple' | 'blue' | 'cyan' | 'pink' | 'green' | 'none';
  delay?: number;
  padding?: string;
}

const glowColors = {
  purple: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.2)] hover:border-neon-purple/30',
  blue: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] hover:border-neon-blue/30',
  cyan: 'hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] hover:border-neon-cyan/30',
  pink: 'hover:shadow-[0_0_30px_rgba(236,72,153,0.2)] hover:border-neon-pink/30',
  green: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] hover:border-neon-green/30',
  none: '',
};

export default function GlassCard({
  children,
  className = '',
  hover = true,
  glow = 'purple',
  delay = 0,
  padding = 'p-6',
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={`
        rounded-2xl ${padding}
        bg-glass backdrop-blur-xl
        border border-glass-border
        transition-all duration-300
        ${hover ? glowColors[glow] : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
