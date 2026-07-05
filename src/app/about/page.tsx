'use client';

import { motion } from 'framer-motion';
import {
  Brain,
  Target,
  Rocket,
  Shield,
  Users,
  Award,
  Lightbulb,
  Heart,
  Globe,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const values = [
  { icon: Lightbulb, title: 'Innovation First', description: 'We push the boundaries of AI to make decision-making smarter, faster, and more accessible.', color: '#8B5CF6' },
  { icon: Shield, title: 'Trust & Privacy', description: 'Your data is encrypted, never sold, and you maintain full control. Privacy is non-negotiable.', color: '#3B82F6' },
  { icon: Heart, title: 'Human-Centered', description: 'AI augments human judgment — it doesn\'t replace it. We empower people to decide with confidence.', color: '#EC4899' },
  { icon: Globe, title: 'Accessible to All', description: 'Everyone deserves access to intelligent decision-making tools, regardless of background or income.', color: '#10B981' },
];

const team = [
  { name: 'Dr. Priya Sharma', role: 'CEO & Co-founder', bio: 'Former Google Brain researcher. PhD in AI Decision Systems from Stanford.', color: '#8B5CF6' },
  { name: 'Arjun Mehta', role: 'CTO & Co-founder', bio: '10+ years at DeepMind. Expert in multi-agent systems and reinforcement learning.', color: '#3B82F6' },
  { name: 'Sarah Chen', role: 'Head of Product', bio: 'Previously at Stripe and Linear. Passionate about beautiful, functional design.', color: '#06B6D4' },
  { name: 'Raj Patel', role: 'Lead AI Engineer', bio: 'Built recommendation systems at Netflix. Masters in ML from CMU.', color: '#10B981' },
  { name: 'Emma Wilson', role: 'Head of Design', bio: 'Former Apple design team. Creates experiences that feel magical and intuitive.', color: '#EC4899' },
  { name: 'David Kim', role: 'VP of Engineering', bio: 'Scaled systems at Vercel. Obsessed with performance and developer experience.', color: '#F59E0B' },
];

const milestones = [
  { year: '2024', title: 'Idea Born', desc: 'Concept developed at Stanford AI Lab hackathon.' },
  { year: '2025 Q1', title: 'Founded', desc: 'Company incorporated, seed funding secured.' },
  { year: '2025 Q3', title: 'Alpha Launch', desc: 'First 1,000 beta users, 3 AI agents operational.' },
  { year: '2026 Q1', title: 'Public Launch', desc: 'Full platform with 7 agents, 150K+ users.' },
  { year: '2026 Q3', title: 'Series A', desc: '$15M raised to scale globally.' },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container-custom">
        {/* Hero */}
        <SectionHeading
          badge="About Us"
          title="Building the Future of Decision Intelligence"
          subtitle="We believe everyone deserves access to AI that can help them see their future before they decide."
        />

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-24"
        >
          <div className="rounded-2xl p-8 md:p-12 bg-gradient-to-br from-neon-purple/10 via-neon-blue/5 to-transparent border border-neon-purple/15">
            <Target className="w-10 h-10 text-neon-purple mx-auto mb-4" />
            <h3 className="text-xl font-bold text-foreground mb-3">Our Mission</h3>
            <p className="text-foreground/60 leading-relaxed">
              To democratize decision intelligence by giving every person access to multi-agent AI that can simulate their future across career, finance, health, education, and relationships — empowering billions to make life-changing decisions with clarity and confidence.
            </p>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {[
            { value: 150, suffix: 'K+', label: 'Active Users' },
            { value: 2.4, suffix: 'M+', label: 'Futures Simulated', decimals: 1 },
            { value: 97.3, suffix: '%', label: 'AI Accuracy', decimals: 1 },
            { value: 50, suffix: '+', label: 'Countries' },
          ].map((stat, i) => (
            <GlassCard key={stat.label} delay={i * 0.1} className="text-center">
              <div className="text-3xl font-bold gradient-text font-mono">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} />
              </div>
              <p className="text-xs text-foreground/40 mt-1">{stat.label}</p>
            </GlassCard>
          ))}
        </div>

        {/* Values */}
        <SectionHeading
          badge="Values"
          title="What We Stand For"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <GlassCard key={v.title} delay={i * 0.1}>
                <Icon className="w-8 h-8 mb-3" style={{ color: v.color }} />
                <h3 className="text-lg font-bold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-foreground/50 leading-relaxed">{v.description}</p>
              </GlassCard>
            );
          })}
        </div>

        {/* Timeline */}
        <SectionHeading badge="Journey" title="Our Story" />
        <div className="max-w-2xl mx-auto mb-24">
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-neon-purple/40 to-neon-cyan/40" />
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative flex gap-6 mb-8 last:mb-0"
              >
                <div className="w-12 h-12 rounded-xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center shrink-0 z-10">
                  <span className="text-[10px] font-bold text-neon-purple">{m.year}</span>
                </div>
                <div className="pt-2">
                  <h4 className="text-lg font-bold text-foreground">{m.title}</h4>
                  <p className="text-sm text-foreground/50">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team */}
        <SectionHeading badge="Team" title="Meet the Minds Behind FutureSelf AI" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {team.map((member, i) => (
            <GlassCard key={member.name} delay={i * 0.05}>
              <div className="flex items-center gap-4 mb-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white"
                  style={{ background: `linear-gradient(135deg, ${member.color}, ${member.color}80)` }}
                >
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{member.name}</h4>
                  <p className="text-xs" style={{ color: member.color }}>{member.role}</p>
                </div>
              </div>
              <p className="text-sm text-foreground/50 leading-relaxed">{member.bio}</p>
              <div className="flex gap-2 mt-3">
                {[MessageCircle, Globe, ExternalLink].map((Icon, j) => (
                  <button key={j} className="p-1.5 rounded-lg text-foreground/20 hover:text-neon-purple hover:bg-neon-purple/10 transition-all cursor-pointer">
                    <Icon className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
