'use client';

import { motion } from 'framer-motion';
import { Sparkles, Zap, Brain, Shield, TrendingUp } from 'lucide-react';
import GradientButton from '../ui/GradientButton';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-gradient-to-r from-neon-purple/10 via-neon-blue/10 to-neon-cyan/5 blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-neon-purple/5 blur-[80px]" />
        <div className="absolute top-1/3 right-0 w-[300px] h-[300px] rounded-full bg-neon-cyan/5 blur-[80px]" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-purple/10 border border-neon-purple/20 mb-8"
            >
              <Sparkles className="w-4 h-4 text-neon-purple" />
              <span className="text-sm font-medium text-neon-purple">
                AI-Powered Decision Intelligence
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
              <span className="gradient-text">FutureSelf</span>
              <br />
              <span className="text-foreground">AI</span>
            </h1>

            <p className="text-lg md:text-xl text-foreground/60 mb-4 max-w-lg leading-relaxed">
              Talk to Your Future Before Making Today&apos;s Decisions.
            </p>
            <p className="text-base text-foreground/40 mb-8 max-w-md leading-relaxed">
              Multi-agent AI simulates your life 1, 3, 5, and 10 years into the future — analyzing career, finances, health, and relationships to give you clarity.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <GradientButton href="/simulator" size="lg" className="flex-col items-start gap-1">
                <span className="inline-flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Simulate My Future
                </span>
                <span className="text-sm text-white/80">Explore AI Journeys inside the simulator</span>
              </GradientButton>
              <GradientButton href="/agents" variant="outline" size="lg">
                <Brain className="w-5 h-5" />
                Meet the AI Agents
              </GradientButton>
            </div>

            {/* Floating badges */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Brain, label: 'Multi-Agent AI' },
                { icon: Shield, label: 'Risk Analysis' },
                { icon: TrendingUp, label: 'Future Predictions' },
              ].map((badge, i) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface/60 border border-glass-border text-xs text-foreground/50"
                >
                  <badge.icon className="w-3.5 h-3.5 text-neon-purple" />
                  {badge.label}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Timeline visualization */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-[560px] mx-auto">
              {/* Glowing center - person silhouette */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue blur-xl opacity-50 animate-glow-pulse" />
                </div>
                <p className="text-center mt-2 text-xs font-medium text-foreground/50">YOU</p>
              </div>

              {/* Timeline branches */}
              {[
                { year: '1 Year', angle: -60, distance: 170, color: '#8B5CF6', icon: '🚀' },
                { year: '3 Years', angle: -20, distance: 200, color: '#3B82F6', icon: '🏙️' },
                { year: '5 Years', angle: 20, distance: 210, color: '#06B6D4', icon: '🌟' },
                { year: '10 Years', angle: 55, distance: 185, color: '#10B981', icon: '🌆' },
              ].map((timeline, i) => {
                const rad = (timeline.angle * Math.PI) / 180;
                const x = Math.cos(rad) * timeline.distance;
                const y = Math.sin(rad) * timeline.distance;

                return (
                  <motion.div
                    key={timeline.year}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.15, duration: 0.5, type: 'spring' }}
                    className="absolute top-1/2 left-1/2 z-10"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    }}
                  >
                    {/* Connection line */}
                    <svg
                      className="absolute top-1/2 left-1/2 pointer-events-none"
                      style={{
                        width: `${timeline.distance}px`,
                        height: '2px',
                        transformOrigin: '0 50%',
                        transform: `rotate(${timeline.angle + 180}deg)`,
                      }}
                    >
                      <defs>
                        <linearGradient id={`line-grad-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor={timeline.color} stopOpacity="0.6" />
                          <stop offset="100%" stopColor={timeline.color} stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <line
                        x1="0" y1="1"
                        x2={timeline.distance} y2="1"
                        stroke={`url(#line-grad-${i})`}
                        strokeWidth="2"
                        strokeDasharray="6 4"
                      />
                    </svg>

                    {/* Timeline node */}
                    <div
                      className="relative w-28 h-28 rounded-2xl flex flex-col items-center justify-center gap-1 cursor-pointer group transition-all duration-300 hover:scale-110"
                      style={{
                        background: `rgba(15, 23, 42, 0.7)`,
                        border: `1px solid ${timeline.color}30`,
                        boxShadow: `0 0 20px ${timeline.color}15`,
                      }}
                    >
                      <span className="text-2xl">{timeline.icon}</span>
                      <span className="text-sm font-bold" style={{ color: timeline.color }}>
                        {timeline.year}
                      </span>
                      <span className="text-[10px] text-foreground/40">Future Self</span>
                      <div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          boxShadow: `0 0 40px ${timeline.color}30, inset 0 0 40px ${timeline.color}10`,
                        }}
                      />
                    </div>
                  </motion.div>
                );
              })}

              {/* Orbital ring */}
              <div className="absolute inset-8 rounded-full border border-dashed border-neon-purple/10 animate-spin-slow" />
              <div className="absolute inset-16 rounded-full border border-neon-blue/8" />
              <div className="absolute inset-24 rounded-full border border-neon-cyan/6" />
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: '2.4M+', label: 'Futures Simulated' },
            { value: '97.3%', label: 'Prediction Accuracy' },
            { value: '150K+', label: 'Active Users' },
            { value: '7', label: 'AI Agents Working' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="text-center py-6 px-4 rounded-2xl bg-surface/40 border border-glass-border"
            >
              <div className="text-2xl md:text-3xl font-bold gradient-text mb-1 font-mono">
                {stat.value}
              </div>
              <div className="text-xs text-foreground/40">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
