'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  TrendingUp,
  GraduationCap,
  Rocket,
  Heart,
  Sun,
  ChevronRight,
  ChevronLeft,
  Zap,
  Plus,
  Target,
  DollarSign,
  Clock,
  Gauge,
} from 'lucide-react';
import GradientButton from '../ui/GradientButton';

const decisionTypes = [
  { id: 'career', label: 'Career', icon: Briefcase, color: '#8B5CF6' },
  { id: 'investment', label: 'Investment', icon: TrendingUp, color: '#3B82F6' },
  { id: 'education', label: 'Education', icon: GraduationCap, color: '#F59E0B' },
  { id: 'startup', label: 'Startup', icon: Rocket, color: '#EF4444' },
  { id: 'health', label: 'Health', icon: Heart, color: '#EC4899' },
  { id: 'lifestyle', label: 'Lifestyle', icon: Sun, color: '#10B981' },
];

const timelines = [
  { value: 1, label: '1 Year', color: '#8B5CF6' },
  { value: 3, label: '3 Years', color: '#3B82F6' },
  { value: 5, label: '5 Years', color: '#06B6D4' },
  { value: 10, label: '10 Years', color: '#10B981' },
];

interface FormData {
  decisionType: string;
  decision: string;
  timeline: number;
  income: string;
  goals: string;
  riskTolerance: number;
}

interface DecisionFormProps {
  onSubmit: (data: FormData) => void;
}

export default function DecisionForm({ onSubmit }: DecisionFormProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    decisionType: '',
    decision: '',
    timeline: 3,
    income: '',
    goals: '',
    riskTolerance: 50,
  });

  const steps = [
    { title: 'Decision Type', subtitle: 'What area of life does this decision affect?' },
    { title: 'Your Decision', subtitle: 'Describe the decision you\'re considering' },
    { title: 'Timeline & Details', subtitle: 'Set your time horizon and financial context' },
    { title: 'Goals & Risk', subtitle: 'Define your goals and risk tolerance' },
  ];

  const canProceed = () => {
    switch (step) {
      case 0: return formData.decisionType !== '';
      case 1: return formData.decision.length > 10;
      case 2: return formData.income !== '';
      case 3: return formData.goals.length > 5;
      default: return true;
    }
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress bar */}
      <div className="flex items-center gap-2 mb-8">
        {steps.map((s, i) => (
          <div key={s.title} className="flex-1 flex items-center gap-2">
            <div
              className={`flex-1 h-1 rounded-full transition-all duration-500 ${
                i <= step
                  ? 'bg-gradient-to-r from-neon-purple to-neon-blue'
                  : 'bg-surface-light'
              }`}
            />
          </div>
        ))}
      </div>

      {/* Step header */}
      <div className="mb-8">
        <p className="text-xs font-semibold text-neon-purple uppercase tracking-wider mb-1">
          Step {step + 1} of {steps.length}
        </p>
        <h2 className="text-2xl font-bold text-foreground">{steps[step].title}</h2>
        <p className="text-sm text-foreground/50 mt-1">{steps[step].subtitle}</p>
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {step === 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {decisionTypes.map((type) => {
                const Icon = type.icon;
                const selected = formData.decisionType === type.id;
                return (
                  <button
                    key={type.id}
                    onClick={() => setFormData({ ...formData, decisionType: type.id })}
                    className={`p-5 rounded-2xl text-center transition-all duration-300 cursor-pointer ${
                      selected
                        ? 'scale-[1.02]'
                        : 'bg-surface/50 border border-glass-border hover:border-foreground/10'
                    }`}
                    style={
                      selected
                        ? {
                            background: `${type.color}15`,
                            border: `2px solid ${type.color}40`,
                            boxShadow: `0 0 30px ${type.color}20`,
                          }
                        : undefined
                    }
                  >
                    <Icon
                      className="w-8 h-8 mx-auto mb-2"
                      style={{ color: selected ? type.color : 'rgba(226, 232, 240, 0.5)' }}
                    />
                    <span
                      className={`text-sm font-medium ${
                        selected ? 'text-foreground' : 'text-foreground/50'
                      }`}
                    >
                      {type.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground/70 mb-2">
                  Describe your decision in detail
                </label>
                <textarea
                  value={formData.decision}
                  onChange={(e) => setFormData({ ...formData, decision: e.target.value })}
                  placeholder="e.g., I'm considering quitting my software engineering job at a top tech company to start my own EdTech startup..."
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-neon-purple/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.1)] resize-none transition-all"
                />
                <p className="text-xs text-foreground/30 mt-2">
                  {formData.decision.length}/500 characters · Be specific for better results
                </p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              {/* Timeline */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground/70 mb-3">
                  <Clock className="w-4 h-4 text-neon-cyan" />
                  Simulation Timeline
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {timelines.map((t) => (
                    <button
                      key={t.value}
                      onClick={() => setFormData({ ...formData, timeline: t.value })}
                      className={`py-3 rounded-xl text-center text-sm font-medium transition-all cursor-pointer ${
                        formData.timeline === t.value
                          ? 'text-white'
                          : 'bg-surface/50 border border-glass-border text-foreground/50 hover:text-foreground/70'
                      }`}
                      style={
                        formData.timeline === t.value
                          ? {
                              background: `linear-gradient(135deg, ${t.color}40, ${t.color}20)`,
                              border: `1px solid ${t.color}50`,
                              boxShadow: `0 0 20px ${t.color}20`,
                            }
                          : undefined
                      }
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Income */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground/70 mb-2">
                  <DollarSign className="w-4 h-4 text-neon-green" />
                  Monthly Income (₹)
                </label>
                <input
                  type="text"
                  value={formData.income}
                  onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                  placeholder="e.g., 150000"
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-neon-purple/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.1)] transition-all font-mono"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              {/* Goals */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground/70 mb-2">
                  <Target className="w-4 h-4 text-neon-purple" />
                  Your Goals
                </label>
                <textarea
                  value={formData.goals}
                  onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                  placeholder="e.g., Financial independence by 40, build a successful company, maintain work-life balance..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-neon-purple/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.1)] resize-none transition-all"
                />
              </div>

              {/* Risk Tolerance */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground/70 mb-3">
                  <Gauge className="w-4 h-4 text-neon-orange" />
                  Risk Tolerance: {formData.riskTolerance}%
                </label>
                <div className="relative">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={formData.riskTolerance}
                    onChange={(e) =>
                      setFormData({ ...formData, riskTolerance: parseInt(e.target.value) })
                    }
                    className="w-full h-2 rounded-full appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #10B981 0%, #F59E0B 50%, #EF4444 100%)`,
                    }}
                  />
                  <div className="flex justify-between text-xs text-foreground/30 mt-2">
                    <span>Conservative</span>
                    <span>Moderate</span>
                    <span>Aggressive</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation buttons */}
      <div className="flex flex-wrap items-center justify-between mt-10 gap-4">
        <button
          onClick={() => setStep(Math.max(0, step - 1))}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
            step === 0
              ? 'opacity-0 pointer-events-none'
              : 'text-foreground/50 hover:text-foreground hover:bg-surface-light'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>

        {step < steps.length - 1 ? (
          <div className="flex flex-wrap items-center gap-3">
            <GradientButton
              onClick={() => setStep(step + 1)}
              variant={canProceed() ? 'primary' : 'secondary'}
              className="flex-col items-start gap-1"
            >
              <span className="inline-flex items-center gap-2">
                Continue
                <ChevronRight className="w-4 h-4" />
              </span>
              <span className="text-xs text-white/80">Complete this step to preview your future</span>
            </GradientButton>

            <GradientButton
              onClick={() => setStep(step + 1)}
              variant="outline"
              className="flex-col items-start gap-1"
            >
              <span className="inline-flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add On
              </span>
              <span className="text-xs text-white/80">Add more inputs before simulation</span>
            </GradientButton>
          </div>
        ) : (
          <GradientButton onClick={handleSubmit} className="flex-col items-start gap-1">
            <span className="inline-flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Simulate My Future
            </span>
            <span className="text-xs text-white/80">Run the full AI forecast</span>
          </GradientButton>
        )}
      </div>
    </div>
  );
}
