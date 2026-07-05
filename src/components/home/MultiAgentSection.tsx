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
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const agents = [
  {
    id: 'career',
    name: 'Career Agent',
    icon: Briefcase,
    color: '#8B5CF6',
    description: 'Analyzes career trajectories, job market trends, skill demand forecasts, and professional growth paths.',
    capabilities: ['Job Market Analysis', 'Skill Gap Detection', 'Career Path Mapping', 'Salary Forecasting'],
    status: 'Active',
  },
  {
    id: 'finance',
    name: 'Finance Agent',
    icon: DollarSign,
    color: '#3B82F6',
    description: 'Models financial outcomes, investment returns, expense projections, and wealth accumulation scenarios.',
    capabilities: ['ROI Calculation', 'Risk Assessment', 'Budget Modeling', 'Investment Analysis'],
    status: 'Active',
  },
  {
    id: 'health',
    name: 'Health Agent',
    icon: Heart,
    color: '#EC4899',
    description: 'Evaluates physical and mental health impacts, stress levels, work-life balance, and wellbeing trajectories.',
    capabilities: ['Stress Analysis', 'Work-Life Balance', 'Burnout Risk', 'Wellness Scoring'],
    status: 'Active',
  },
  {
    id: 'education',
    name: 'Education Agent',
    icon: GraduationCap,
    color: '#F59E0B',
    description: 'Assesses learning opportunities, skill development, certification value, and knowledge growth paths.',
    capabilities: ['Course ROI', 'Skill Mapping', 'Certification Value', 'Learning Paths'],
    status: 'Active',
  },
  {
    id: 'family',
    name: 'Family Agent',
    icon: Users,
    color: '#10B981',
    description: 'Considers family dynamics, relationship impacts, lifestyle changes, and social well-being factors.',
    capabilities: ['Relationship Impact', 'Lifestyle Analysis', 'Social Network', 'Family Planning'],
    status: 'Active',
  },
  {
    id: 'risk',
    name: 'Risk Agent',
    icon: ShieldAlert,
    color: '#EF4444',
    description: 'Identifies potential risks, failure scenarios, mitigation strategies, and worst-case contingencies.',
    capabilities: ['Risk Scoring', 'Failure Analysis', 'Mitigation Plans', 'Safety Nets'],
    status: 'Active',
  },
];

const orchestrator = {
  id: 'orchestrator',
  name: 'AI Orchestrator',
  icon: Brain,
  color: '#06B6D4',
  description: 'The central intelligence that coordinates all agents, synthesizes their analyses, resolves conflicts, and produces the final unified recommendation.',
  capabilities: ['Agent Coordination', 'Conflict Resolution', 'Synthesis Engine', 'Final Scoring'],
};

export default function MultiAgentSection() {
  const [activeAgent, setActiveAgent] = useState<string | null>(null);
  const selected = activeAgent
    ? [...agents, orchestrator].find((a) => a.id === activeAgent)
    : orchestrator;

  return (
    <section className="py-32 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon-cyan/5 blur-[120px]" />

      <div className="container-custom relative z-10">
        <SectionHeading
          badge="Multi-Agent Architecture"
          title="7 AI Agents. One Unified Intelligence."
          subtitle="Each agent specializes in a critical dimension of your life, working together through our AI Orchestrator to deliver holistic recommendations."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Agent Network */}
          <div className="relative w-full aspect-square max-w-[500px] mx-auto">
            {/* Orchestrator center */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer"
              whileHover={{ scale: 1.1 }}
              onClick={() => setActiveAgent('orchestrator')}
            >
              <div className="relative">
                <div
                  className={`w-24 h-24 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                    activeAgent === 'orchestrator' ? 'scale-110' : ''
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${orchestrator.color}30, ${orchestrator.color}10)`,
                    border: `2px solid ${orchestrator.color}50`,
                    boxShadow: activeAgent === 'orchestrator' ? `0 0 40px ${orchestrator.color}40` : `0 0 20px ${orchestrator.color}20`,
                  }}
                >
                  <Brain className="w-10 h-10" style={{ color: orchestrator.color }} />
                </div>
                {/* Pulse rings */}
                <div
                  className="absolute inset-0 rounded-2xl animate-pulse-ring"
                  style={{ border: `1px solid ${orchestrator.color}30` }}
                />
                <p className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-xs font-semibold text-foreground/60 whitespace-nowrap">
                  AI Orchestrator
                </p>
              </div>
            </motion.div>

            {/* Orbital agents */}
            {agents.map((agent, i) => {
              const angle = (i * 360) / agents.length - 90;
              const rad = (angle * Math.PI) / 180;
              const radius = 180;
              const x = Math.cos(rad) * radius;
              const y = Math.sin(rad) * radius;
              const Icon = agent.icon;

              return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, type: 'spring' }}
                  className="absolute top-1/2 left-1/2 z-10 cursor-pointer"
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  }}
                  whileHover={{ scale: 1.15 }}
                  onClick={() => setActiveAgent(agent.id)}
                >
                  {/* Connection line to center */}
                  <svg
                    className="absolute top-1/2 left-1/2 pointer-events-none -z-10"
                    width={radius}
                    height="2"
                    style={{
                      transformOrigin: '0 50%',
                      transform: `rotate(${angle + 180}deg)`,
                    }}
                  >
                    <line
                      x1="0" y1="1" x2={radius} y2="1"
                      stroke={agent.color}
                      strokeWidth="1"
                      strokeOpacity="0.3"
                      strokeDasharray="4 6"
                    />
                  </svg>

                  <div
                    className={`w-16 h-16 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      activeAgent === agent.id ? 'scale-110' : ''
                    }`}
                    style={{
                      background: `${agent.color}15`,
                      border: `1px solid ${agent.color}30`,
                      boxShadow: activeAgent === agent.id ? `0 0 30px ${agent.color}40` : `0 0 10px ${agent.color}15`,
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color: agent.color }} />
                  </div>
                  <p className="text-[10px] text-center mt-1.5 text-foreground/50 font-medium whitespace-nowrap">
                    {agent.name}
                  </p>
                </motion.div>
              );
            })}

            {/* Orbital rings */}
            <div className="absolute inset-[25%] rounded-full border border-dashed border-foreground/5 animate-spin-slow" />
          </div>

          {/* Right: Agent details */}
          <div>
            <AnimatePresence mode="wait">
              {selected && (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl p-8 bg-glass backdrop-blur-xl border border-glass-border"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center"
                      style={{
                        background: `${selected.color}15`,
                        border: `1px solid ${selected.color}30`,
                      }}
                    >
                      <selected.icon className="w-7 h-7" style={{ color: selected.color }} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{selected.name}</h3>
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-medium"
                        style={{ color: selected.color }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: selected.color }} />
                        Active & Processing
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-foreground/60 leading-relaxed mb-6">
                    {selected.description}
                  </p>

                  <h4 className="text-xs font-semibold text-foreground/40 uppercase tracking-wider mb-3">
                    Capabilities
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selected.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium"
                        style={{
                          background: `${selected.color}08`,
                          border: `1px solid ${selected.color}15`,
                          color: `${selected.color}`,
                        }}
                      >
                        <div className="w-1 h-1 rounded-full" style={{ backgroundColor: selected.color }} />
                        {cap}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Click hint */}
            <p className="text-xs text-foreground/30 mt-4 text-center lg:text-left">
              Click any agent to explore its capabilities →
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
