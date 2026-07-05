'use client';

import { motion } from 'framer-motion';
import {
  MessageSquare,
  Database,
  Brain,
  GitBranch,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const steps = [
  {
    icon: MessageSquare,
    title: 'Enter Decision',
    description: 'Describe your life decision — career move, investment, education, or lifestyle change.',
    color: '#8B5CF6',
  },
  {
    icon: Database,
    title: 'AI Collects Context',
    description: 'Our AI gathers relevant data about your profile, goals, market conditions, and risk factors.',
    color: '#7C3AED',
  },
  {
    icon: Brain,
    title: 'Multi-Agent Analysis',
    description: '7 specialized AI agents analyze your decision from career, finance, health, and family angles.',
    color: '#3B82F6',
  },
  {
    icon: GitBranch,
    title: 'Future Simulations',
    description: 'AI generates multiple timeline branches showing possible outcomes at 1, 3, 5, and 10 years.',
    color: '#2563EB',
  },
  {
    icon: ShieldCheck,
    title: 'Risk Scores',
    description: 'Each scenario is scored for risk, confidence, financial impact, and personal fulfillment.',
    color: '#06B6D4',
  },
  {
    icon: CheckCircle2,
    title: 'Recommendation',
    description: 'Receive a personalized AI recommendation with actionable steps to optimize your future.',
    color: '#10B981',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-32 relative">
      <div className="container-custom">
        <SectionHeading
          badge="How It Works"
          title="From Decision to Clarity in 6 Steps"
          subtitle="Our multi-agent AI pipeline transforms uncertainty into actionable intelligence in seconds."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical connecting line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-purple/50 via-neon-blue/50 to-neon-green/50 md:-translate-x-px" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex items-center gap-6 mb-12 last:mb-0 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content card */}
                <div className={`flex-1 ml-16 md:ml-0 ${isLeft ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                  <div
                    className="inline-block p-4 rounded-2xl mb-3 transition-all duration-300 hover:scale-105"
                    style={{
                      background: `${step.color}10`,
                      border: `1px solid ${step.color}20`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: step.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-foreground/50 leading-relaxed">{step.description}</p>
                </div>

                {/* Center dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <div
                    className="w-4 h-4 rounded-full border-2"
                    style={{
                      borderColor: step.color,
                      backgroundColor: `${step.color}30`,
                      boxShadow: `0 0 12px ${step.color}40`,
                    }}
                  />
                </div>

                {/* Spacer for other side */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
