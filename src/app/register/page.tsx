'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Mail, Lock, User, Eye, EyeOff, ArrowRight, ExternalLink, Globe, Check } from 'lucide-react';
import Link from 'next/link';
import GradientButton from '@/components/ui/GradientButton';

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const passwordChecks = [
    { label: 'At least 8 characters', met: formData.password.length >= 8 },
    { label: 'One uppercase letter', met: /[A-Z]/.test(formData.password) },
    { label: 'One number', met: /\d/.test(formData.password) },
    { label: 'One special character', met: /[!@#$%^&*]/.test(formData.password) },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-neon-blue/5 blur-[120px]" />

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
          <h1 className="text-2xl font-bold text-foreground">Create your account</h1>
          <p className="text-sm text-foreground/50 mt-1">Start making smarter decisions today</p>
        </div>

        {/* Progress */}
        <div className="flex gap-2 mb-6">
          {['Account', 'Verify'].map((s, i) => (
            <div key={s} className="flex-1">
              <div className={`h-1 rounded-full transition-all ${i <= step ? 'bg-gradient-to-r from-neon-purple to-neon-blue' : 'bg-surface-light'}`} />
              <p className={`text-[10px] mt-1 ${i <= step ? 'text-foreground/60' : 'text-foreground/30'}`}>{s}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl p-8 bg-glass backdrop-blur-xl border border-glass-border">
          {/* Social */}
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
            <span className="text-xs text-foreground/30">or sign up with email</span>
            <div className="flex-1 h-px bg-glass-border" />
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground/70 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-neon-purple/40 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground/70 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-neon-purple/40 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground/70 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Create a strong password"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-surface border border-glass-border text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-neon-purple/40 transition-all"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-foreground/30 hover:text-foreground/60 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {formData.password && (
                <div className="mt-2 space-y-1">
                  {passwordChecks.map((check) => (
                    <div key={check.label} className="flex items-center gap-2">
                      <Check className={`w-3 h-3 ${check.met ? 'text-neon-green' : 'text-foreground/20'}`} />
                      <span className={`text-xs ${check.met ? 'text-neon-green' : 'text-foreground/30'}`}>
                        {check.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-start gap-2">
              <input type="checkbox" className="w-4 h-4 mt-0.5 rounded border-glass-border bg-surface accent-neon-purple" />
              <span className="text-xs text-foreground/50">
                I agree to the{' '}
                <Link href="#" className="text-neon-purple hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link href="#" className="text-neon-purple hover:underline">Privacy Policy</Link>
              </span>
            </div>

            <GradientButton type="submit" fullWidth>
              Create Account
              <ArrowRight className="w-4 h-4" />
            </GradientButton>
          </div>
        </div>

        <p className="text-center text-sm text-foreground/40 mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-neon-purple hover:text-neon-purple/80 font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
