'use client';

import { motion } from 'framer-motion';
import {
  Zap,
  Brain,
  GitBranch,
  ShieldCheck,
  Gauge,
  ArrowLeftRight,
  Target,
  BarChart3,
  MessageCircle,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

const features = [
  {
    icon: Zap,
    title: 'AI Decision Simulator',
    description: 'Simulate any life decision and see multiple possible futures with detailed outcome analysis.',
    color: '#8B5CF6',
  },
  {
    icon: Brain,
    title: 'Multi-Agent Reasoning',
    description: '7 specialized AI agents collaborate to analyze your decision from every angle simultaneously.',
    color: '#3B82F6',
  },
  {
    icon: GitBranch,
    title: 'Future Timeline Prediction',
    description: 'Visualize branching timelines at 1, 3, 5, and 10-year horizons with key milestones.',
    color: '#06B6D4',
  },
  {
    icon: ShieldCheck,
    title: 'Risk Analysis',
    description: 'Comprehensive risk scoring with failure scenarios, mitigation strategies, and safety nets.',
    color: '#EF4444',
  },
  {
    icon: Gauge,
    title: 'Confidence Score',
    description: 'Every prediction comes with a confidence score so you know how reliable the forecast is.',
    color: '#F59E0B',
  },
  {
    icon: ArrowLeftRight,
    title: 'Scenario Comparison',
    description: 'Compare multiple future scenarios side-by-side with visual charts and metrics.',
    color: '#10B981',
  },
  {
    icon: Target,
    title: 'Personalized Recommendations',
    description: 'Receive tailored action plans based on your unique profile, goals, and risk tolerance.',
    color: '#EC4899',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Track all your simulations, predictions, and outcomes in a beautiful analytics dashboard.',
    color: '#8B5CF6',
  },
  {
    icon: MessageCircle,
    title: 'AI Chat Assistant',
    description: 'Ask follow-up questions and explore scenarios through natural conversation with our AI.',
    color: '#3B82F6',
  },
];

export default function FeaturesGrid() {
  return (
    <section className="py-32 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/20 to-transparent" />

      <div className="container-custom">
        <SectionHeading
          badge="Features"
          title="Everything You Need to Decide with Confidence"
          subtitle="A comprehensive suite of AI-powered tools designed to transform uncertainty into clarity."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <GlassCard key={feature.title} delay={i * 0.05} glow="purple">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: `${feature.color}12`,
                    border: `1px solid ${feature.color}20`,
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-foreground/50 leading-relaxed">{feature.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
