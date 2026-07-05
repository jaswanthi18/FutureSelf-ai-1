'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  DollarSign,
  Heart,
  GraduationCap,
  Users,
  ShieldAlert,
  Brain,
  Activity,
  Cpu,
  Network,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';

const agents = [
  {
    id: 'orchestrator',
    name: 'AI Orchestrator',
    icon: Brain,
    color: '#06B6D4',
    role: 'Central Intelligence',
    description: 'The brain of the system. Coordinates all agents, resolves conflicting analyses, weights recommendations based on context, and produces the final unified prediction.',
    capabilities: ['Agent Coordination', 'Conflict Resolution', 'Weighted Synthesis', 'Final Scoring', 'Context Management', 'Priority Routing'],
    performance: { accuracy: 97.3, latency: '1.2s', uptime: 99.99, tasksCompleted: 15420 },
    status: 'active',
  },
  {
    id: 'career',
    name: 'Career Agent',
    icon: Briefcase,
    color: '#8B5CF6',
    role: 'Career Intelligence',
    description: 'Specializes in analyzing career trajectories, job market dynamics, skill demand forecasting, salary benchmarking, and professional growth optimization.',
    capabilities: ['Job Market Analysis', 'Skill Gap Detection', 'Career Path Mapping', 'Salary Forecasting', 'Industry Trends', 'Network Analysis'],
    performance: { accuracy: 94.1, latency: '0.8s', uptime: 99.95, tasksCompleted: 8340 },
    status: 'active',
  },
  {
    id: 'finance',
    name: 'Finance Agent',
    icon: DollarSign,
    color: '#3B82F6',
    role: 'Financial Intelligence',
    description: 'Models financial outcomes with high precision — investment returns, expense projections, loan impacts, tax implications, and long-term wealth accumulation scenarios.',
    capabilities: ['ROI Calculation', 'Risk Assessment', 'Budget Modeling', 'Investment Analysis', 'Tax Optimization', 'Wealth Projection'],
    performance: { accuracy: 96.8, latency: '0.9s', uptime: 99.97, tasksCompleted: 12100 },
    status: 'active',
  },
  {
    id: 'health',
    name: 'Health Agent',
    icon: Heart,
    color: '#EC4899',
    role: 'Wellness Intelligence',
    description: 'Evaluates physical health, mental wellness, stress impacts, work-life balance metrics, and long-term wellbeing trajectories based on lifestyle decisions.',
    capabilities: ['Stress Analysis', 'Work-Life Scoring', 'Burnout Prediction', 'Wellness Tracking', 'Mental Health Risk', 'Recovery Planning'],
    performance: { accuracy: 91.5, latency: '0.7s', uptime: 99.92, tasksCompleted: 6780 },
    status: 'idle',
  },
  {
    id: 'education',
    name: 'Education Agent',
    icon: GraduationCap,
    color: '#F59E0B',
    role: 'Learning Intelligence',
    description: 'Assesses educational investments, certification ROI, skill development timelines, course quality scoring, and knowledge growth trajectories.',
    capabilities: ['Course ROI Analysis', 'Skill Mapping', 'Certification Value', 'Learning Paths', 'Institution Ranking', 'Knowledge Scoring'],
    performance: { accuracy: 92.3, latency: '0.6s', uptime: 99.94, tasksCompleted: 5420 },
    status: 'active',
  },
  {
    id: 'family',
    name: 'Family Agent',
    icon: Users,
    color: '#10B981',
    role: 'Social Intelligence',
    description: 'Considers family dynamics, relationship impacts, social network changes, lifestyle quality, and interpersonal well-being in decision outcomes.',
    capabilities: ['Relationship Impact', 'Lifestyle Scoring', 'Social Network', 'Family Planning', 'Support System', 'Quality of Life'],
    performance: { accuracy: 89.7, latency: '0.5s', uptime: 99.90, tasksCompleted: 4210 },
    status: 'idle',
  },
  {
    id: 'risk',
    name: 'Risk Agent',
    icon: ShieldAlert,
    color: '#EF4444',
    role: 'Risk Intelligence',
    description: 'Identifies potential risks across all dimensions, models failure scenarios, designs mitigation strategies, and establishes contingency frameworks.',
    capabilities: ['Risk Scoring', 'Failure Modeling', 'Mitigation Plans', 'Safety Nets', 'Scenario Testing', 'Early Warning'],
    performance: { accuracy: 95.6, latency: '1.0s', uptime: 99.96, tasksCompleted: 9870 },
    status: 'active',
  },
];

export default function AgentsPage() {
  const [selected, setSelected] = useState(agents[0]);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container-custom">
        <SectionHeading
          badge="AI Agents"
          title="Meet Your AI Team"
          subtitle="Seven specialized AI agents working in concert to analyze every dimension of your decisions."
        />

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Agent list */}
          <div className="space-y-3">
            {agents.map((agent) => {
              const Icon = agent.icon;
              const isSelected = selected.id === agent.id;
              return (
                <motion.button
                  key={agent.id}
                  onClick={() => setSelected(agent)}
                  whileHover={{ x: 4 }}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-glass border-l-2'
                      : 'bg-surface/30 border border-glass-border hover:bg-surface/60'
                  }`}
                  style={
                    isSelected
                      ? { borderColor: agent.color, boxShadow: `0 0 20px ${agent.color}15` }
                      : undefined
                  }
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${agent.color}15`, border: `1px solid ${agent.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: agent.color }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm font-semibold truncate ${isSelected ? 'text-foreground' : 'text-foreground/70'}`}>
                      {agent.name}
                    </p>
                    <p className="text-xs text-foreground/40">{agent.role}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div
                      className={`w-2 h-2 rounded-full ${agent.status === 'active' ? 'animate-pulse' : ''}`}
                      style={{ backgroundColor: agent.status === 'active' ? '#10B981' : '#6B7280' }}
                    />
                    <span className="text-[10px] text-foreground/30 capitalize">{agent.status}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Agent detail */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard hover={false} padding="p-8">
                  {/* Header */}
                  <div className="flex items-start gap-5 mb-8">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ background: `${selected.color}15`, border: `1px solid ${selected.color}25` }}
                    >
                      <selected.icon className="w-8 h-8" style={{ color: selected.color }} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">{selected.name}</h2>
                      <p className="text-sm mt-1" style={{ color: selected.color }}>{selected.role}</p>
                      <p className="text-sm text-foreground/50 mt-2 leading-relaxed">{selected.description}</p>
                    </div>
                  </div>

                  {/* Performance metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                    {[
                      { label: 'Accuracy', value: `${selected.performance.accuracy}%`, icon: CheckCircle2 },
                      { label: 'Latency', value: selected.performance.latency, icon: Zap },
                      { label: 'Uptime', value: `${selected.performance.uptime}%`, icon: Activity },
                      { label: 'Tasks Done', value: selected.performance.tasksCompleted.toLocaleString(), icon: Cpu },
                    ].map((metric) => {
                      const MIcon = metric.icon;
                      return (
                        <div
                          key={metric.label}
                          className="p-3 rounded-xl text-center"
                          style={{ background: `${selected.color}08`, border: `1px solid ${selected.color}12` }}
                        >
                          <MIcon className="w-4 h-4 mx-auto mb-1.5" style={{ color: selected.color }} />
                          <p className="text-lg font-bold font-mono text-foreground">{metric.value}</p>
                          <p className="text-[10px] text-foreground/40 uppercase tracking-wider">{metric.label}</p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Capabilities */}
                  <h4 className="text-xs font-semibold text-foreground/40 uppercase tracking-wider mb-3">
                    Core Capabilities
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {selected.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm"
                        style={{ background: `${selected.color}08`, border: `1px solid ${selected.color}12` }}
                      >
                        <Network className="w-3.5 h-3.5 shrink-0" style={{ color: selected.color }} />
                        <span className="text-foreground/70 text-xs">{cap}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
