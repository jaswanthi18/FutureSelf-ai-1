'use client';

import { ReactNode } from 'react';
import Link from 'next/link';

interface GradientButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  fullWidth?: boolean;
}

export default function GradientButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  fullWidth = false,
}: GradientButtonProps) {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variants = {
    primary: `
      bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan
      text-white font-semibold
      hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]
      hover:-translate-y-0.5
      active:translate-y-0
    `,
    secondary: `
      bg-surface border border-glass-border
      text-foreground font-medium
      hover:bg-surface-light hover:border-neon-purple/30
      hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]
    `,
    outline: `
      bg-transparent border border-neon-purple/40
      text-neon-purple font-medium
      hover:bg-neon-purple/10 hover:border-neon-purple/60
      hover:shadow-[0_0_20px_rgba(139,92,246,0.2)]
    `,
  };

  const classes = `
    inline-flex items-center justify-center gap-2
    rounded-xl ${sizes[size]} ${variants[variant]}
    transition-all duration-300 cursor-pointer
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
