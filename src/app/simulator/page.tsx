'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Brain, Loader2 } from 'lucide-react';
import DecisionForm from '@/components/simulator/DecisionForm';
import SimulationResults from '@/components/simulator/SimulationResults';
import SectionHeading from '@/components/ui/SectionHeading';

export default function SimulatorPage() {
  const [state, setState] = useState<'form' | 'loading' | 'results'>('form');

  const handleSubmit = () => {
    setState('loading');
    // Simulate AI processing time
    setTimeout(() => setState('results'), 3000);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container-custom">
        <SectionHeading
          badge="Decision Simulator"
          title="Simulate Your Future"
          subtitle="Enter your decision and let our multi-agent AI simulate multiple possible outcomes across career, finance, health, and lifestyle."
        />

        <AnimatePresence mode="wait">
          {state === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="rounded-2xl p-6 md:p-10 bg-glass backdrop-blur-xl border border-glass-border max-w-3xl mx-auto">
                <DecisionForm onSubmit={handleSubmit} />
              </div>
            </motion.div>
          )}

          {state === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-20"
            >
              <div className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 rounded-full border-2 border-neon-purple/20 animate-spin-slow" />
                <div className="absolute inset-2 rounded-full border-2 border-t-neon-blue border-r-transparent border-b-transparent border-l-transparent animate-spin" style={{ animationDuration: '1.5s' }} />
                <div className="absolute inset-4 rounded-full border-2 border-b-neon-cyan border-r-transparent border-t-transparent border-l-transparent animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Brain className="w-10 h-10 text-neon-purple animate-pulse" />
                </div>
              </div>

              <h3 className="text-xl font-bold text-foreground mb-2">AI Agents Processing...</h3>
              <div className="space-y-2 max-w-sm mx-auto">
                {[
                  'Career Agent analyzing job market...',
                  'Finance Agent modeling projections...',
                  'Health Agent evaluating impact...',
                  'Risk Agent calculating scenarios...',
                  'Orchestrator synthesizing results...',
                ].map((msg, i) => (
                  <motion.p
                    key={msg}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.5 }}
                    className="text-sm text-foreground/40 flex items-center gap-2"
                  >
                    <Loader2 className="w-3 h-3 animate-spin text-neon-purple" />
                    {msg}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          )}

          {state === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neon-green/15 border border-neon-green/25 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-neon-green" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Simulation Complete</h3>
                    <p className="text-xs text-foreground/40">7 agents • 3 scenarios • 4 timelines analyzed</p>
                  </div>
                </div>
                <button
                  onClick={() => setState('form')}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-foreground/50 bg-surface border border-glass-border hover:text-foreground hover:bg-surface-light transition-all cursor-pointer"
                >
                  New Simulation
                </button>
              </div>
              <SimulationResults />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
