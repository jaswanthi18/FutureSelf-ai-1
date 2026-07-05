'use client';

import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Calendar,
  MapPin,
  Briefcase,
  Brain,
  Trophy,
  TrendingUp,
  Clock,
  Edit3,
  Zap,
  Target,
} from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const activityHistory = [
  { title: 'Simulated career switch to Product Management', time: '2 hours ago', type: 'Career', confidence: 87 },
  { title: 'Analyzed ₹5L investment in index funds', time: '5 hours ago', type: 'Investment', confidence: 93 },
  { title: 'Evaluated MBA from ISB Hyderabad', time: '1 day ago', type: 'Education', confidence: 79 },
  { title: 'Simulated SaaS startup viability', time: '2 days ago', type: 'Startup', confidence: 71 },
  { title: 'Analyzed buying 2BHK in Bangalore', time: '3 days ago', type: 'Lifestyle', confidence: 85 },
  { title: 'Simulated UPSC preparation journey', time: '5 days ago', type: 'Education', confidence: 68 },
];

export default function ProfilePage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container-custom max-w-5xl">
        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-8 bg-glass backdrop-blur-xl border border-glass-border mb-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center">
                <User className="w-10 h-10 text-white" />
              </div>
              <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg bg-surface border border-glass-border flex items-center justify-center hover:bg-surface-light transition-colors cursor-pointer">
                <Edit3 className="w-3.5 h-3.5 text-foreground/60" />
              </button>
            </div>

            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground">Alex Johnson</h1>
              <p className="text-sm text-foreground/50 mb-3">Decision Maker · Pro Plan</p>
              <div className="flex flex-wrap gap-4 text-xs text-foreground/40">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  alex@example.com
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  Bangalore, India
                </span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5" />
                  Software Engineer
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Joined March 2026
                </span>
              </div>
            </div>

            <button className="px-4 py-2 rounded-xl text-sm font-medium text-foreground/50 bg-surface border border-glass-border hover:text-foreground hover:bg-surface-light transition-all cursor-pointer">
              <Edit3 className="w-4 h-4 inline mr-1.5" />
              Edit Profile
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Simulations Run', value: 47, icon: Zap, color: '#8B5CF6' },
            { label: 'Avg Confidence', value: 84.6, suffix: '%', icon: Target, color: '#3B82F6', decimals: 1 },
            { label: 'Decisions Made', value: 12, icon: Trophy, color: '#10B981' },
            { label: 'Hours Saved', value: 156, icon: Clock, color: '#F59E0B' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <GlassCard key={stat.label} delay={i * 0.05} padding="p-5">
                <Icon className="w-5 h-5 mb-2" style={{ color: stat.color }} />
                <div className="text-2xl font-bold font-mono text-foreground">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix || ''} decimals={stat.decimals || 0} />
                </div>
                <p className="text-xs text-foreground/40 mt-1">{stat.label}</p>
              </GlassCard>
            );
          })}
        </div>

        {/* Activity & Insights */}
        <div className="grid lg:grid-cols-2 gap-6">
          <GlassCard hover={false} glow="purple">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-neon-cyan" />
              Decision History
            </h3>
            <div className="space-y-3">
              {activityHistory.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-surface/40 border border-glass-border hover:border-foreground/10 transition-colors cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-foreground/70 truncate">{item.title}</p>
                    <p className="text-xs text-foreground/30">{item.type} · {item.time}</p>
                  </div>
                  <span className="text-sm font-mono font-medium text-neon-purple ml-3">
                    {item.confidence}%
                  </span>
                </motion.div>
              ))}
            </div>
          </GlassCard>

          <GlassCard hover={false} glow="blue">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-neon-purple" />
              AI Insights
            </h3>
            <div className="space-y-4">
              {[
                { title: 'Decision Pattern', desc: 'You tend to analyze career decisions most thoroughly. Consider applying the same rigor to financial decisions.', color: '#8B5CF6' },
                { title: 'Risk Profile', desc: 'Your average risk tolerance is moderate (52%). You could benefit from slightly more aggressive strategies for long-term goals.', color: '#3B82F6' },
                { title: 'Top Strength', desc: 'Your simulations show strong goal clarity — 87% of your decisions align with stated long-term objectives.', color: '#10B981' },
                { title: 'Growth Area', desc: 'Consider health impact more in your decisions. Only 2 of 47 simulations included health metrics.', color: '#F59E0B' },
              ].map((insight) => (
                <div
                  key={insight.title}
                  className="p-3 rounded-xl"
                  style={{ background: `${insight.color}08`, border: `1px solid ${insight.color}12` }}
                >
                  <h4 className="text-sm font-semibold text-foreground mb-1">{insight.title}</h4>
                  <p className="text-xs text-foreground/50 leading-relaxed">{insight.desc}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
