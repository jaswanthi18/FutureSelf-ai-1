'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Mail, Lock, Eye, EyeOff, ArrowRight, ExternalLink, Globe } from 'lucide-react';
import Link from 'next/link';
import GradientButton from '@/components/ui/GradientButton';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4">
      {/* Background effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-neon-purple/5 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">FutureSelf AI</span>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Welcome back</h1>
          <p className="text-sm text-foreground/50 mt-1">Sign in to continue simulating your future</p>
        </div>

        {/* Form */}
        <div className="rounded-2xl p-8 bg-glass backdrop-blur-xl border border-glass-border">
          {/* Social login */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-surface border border-glass-border text-sm font-medium text-foreground/70 hover:bg-surface-light hover:text-foreground transition-all cursor-pointer">
              <Globe className="w-4 h-4" />
              Google
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-surface border border-glass-border text-sm font-medium text-foreground/70 hover:bg-surface-light hover:text-foreground transition-all cursor-pointer">
              <ExternalLink className="w-4 h-4" />
              GitHub
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-glass-border" />
            <span className="text-xs text-foreground/30">or continue with email</span>
            <div className="flex-1 h-px bg-glass-border" />
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground/70 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-neon-purple/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.1)] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground/70 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-surface border border-glass-border text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-neon-purple/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.1)] transition-all"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-foreground/30 hover:text-foreground/60 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-glass-border bg-surface accent-neon-purple" />
                <span className="text-xs text-foreground/50">Remember me</span>
              </label>
              <Link href="#" className="text-xs text-neon-purple hover:text-neon-purple/80 transition-colors">
                Forgot password?
              </Link>
            </div>

            <GradientButton type="submit" fullWidth>
              Sign In
              <ArrowRight className="w-4 h-4" />
            </GradientButton>
          </div>
        </div>

        <p className="text-center text-sm text-foreground/40 mt-6">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-neon-purple hover:text-neon-purple/80 font-medium transition-colors">
            Create account
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
