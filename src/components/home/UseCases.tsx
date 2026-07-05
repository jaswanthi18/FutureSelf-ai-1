'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Rocket,
  BookOpen,
  GraduationCap,
  Home,
  ArrowRightLeft,
  TrendingUp,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const useCases = [
  {
    id: 'emi',
    icon: Smartphone,
    title: 'Buying a Phone on EMI',
    description: 'Should you buy that new iPhone on EMI? Our AI simulates the financial impact over 1-3 years — including hidden costs, opportunity cost of the EMI amount, and alternatives.',
    metrics: { risk: 'Low', confidence: '94%', impact: 'Financial' },
    color: '#8B5CF6',
    scenario: '₹5,000/month EMI for 12 months vs investing that money in mutual funds.',
  },
  {
    id: 'startup',
    icon: Rocket,
    title: 'Quitting Job for Startup',
    description: 'The biggest career decision — should you leave your stable job to start a business? AI analyzes runway, market conditions, skills, and family impact.',
    metrics: { risk: 'High', confidence: '87%', impact: 'Career + Finance' },
    color: '#EF4444',
    scenario: '₹15L savings, 18-month runway, EdTech idea in competitive market.',
  },
  {
    id: 'upsc',
    icon: BookOpen,
    title: 'Preparing for UPSC',
    description: 'Is UPSC preparation worth the 2-3 year commitment? AI evaluates success probability, financial impact, alternative careers, and mental health considerations.',
    metrics: { risk: 'Medium', confidence: '91%', impact: 'Career + Education' },
    color: '#F59E0B',
    scenario: '2 years full-time prep, coaching costs ₹2L, opportunity cost of ₹20L salary.',
  },
  {
    id: 'education',
    icon: GraduationCap,
    title: 'Higher Education Abroad',
    description: 'MBA or MS abroad — worth the investment? AI models loan repayment, salary growth, visa scenarios, and ROI comparison with domestic options.',
    metrics: { risk: 'Medium', confidence: '89%', impact: 'Education + Finance' },
    color: '#3B82F6',
    scenario: 'MS in CS from US university, ₹40L total cost, H1B visa uncertainty.',
  },
  {
    id: 'house',
    icon: Home,
    title: 'Buying a House',
    description: 'Rent vs. buy — the eternal dilemma. AI factors in EMI burden, property appreciation, lifestyle impact, tax benefits, and long-term wealth building.',
    metrics: { risk: 'Medium', confidence: '92%', impact: 'Financial + Lifestyle' },
    color: '#10B981',
    scenario: '₹80L property, ₹50K EMI for 20 years vs ₹25K rent + investing difference.',
  },
  {
    id: 'career',
    icon: ArrowRightLeft,
    title: 'Changing Careers',
    description: 'Switching from IT to product management? From corporate to freelancing? AI maps the transition timeline, skill gaps, income dips, and growth trajectory.',
    metrics: { risk: 'Medium', confidence: '88%', impact: 'Career + Income' },
    color: '#EC4899',
    scenario: 'Senior Developer → Product Manager, expected 30% initial pay cut.',
  },
  {
    id: 'stocks',
    icon: TrendingUp,
    title: 'Investing in Stocks',
    description: 'Should you invest ₹5L in stocks right now? AI analyzes market timing, portfolio allocation, risk tolerance match, and compares with safer alternatives.',
    metrics: { risk: 'High', confidence: '85%', impact: 'Financial' },
    color: '#06B6D4',
    scenario: '₹5L lump sum in mid-cap stocks vs SIP in index funds.',
  },
];

export default function UseCases() {
  const [active, setActive] = useState(0);
  const activeCase = useCases[active];
  const Icon = activeCase.icon;

  return (
    <section className="py-32 relative">
      <div className="container-custom">
        <SectionHeading
          badge="Use Cases"
          title="Real Decisions. Real Simulations."
          subtitle="See how FutureSelf AI helps with everyday life-changing decisions that millions of people face."
        />

        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {useCases.map((uc, i) => {
            const UcIcon = uc.icon;
            return (
              <button
                key={uc.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                  active === i
                    ? 'text-white shadow-lg'
                    : 'text-foreground/50 bg-surface/50 border border-glass-border hover:text-foreground/80 hover:bg-surface-light'
                }`}
                style={
                  active === i
                    ? {
                        background: `linear-gradient(135deg, ${uc.color}30, ${uc.color}15)`,
                        border: `1px solid ${uc.color}40`,
                        boxShadow: `0 0 20px ${uc.color}20`,
                      }
                    : undefined
                }
              >
                <UcIcon className="w-4 h-4" />
                <span className="hidden sm:inline">{uc.title}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCase.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <div
              className="rounded-2xl p-8 md:p-10 backdrop-blur-xl"
              style={{
                background: `rgba(15, 23, 42, 0.6)`,
                border: `1px solid ${activeCase.color}25`,
              }}
            >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{
                        background: `${activeCase.color}15`,
                        border: `1px solid ${activeCase.color}25`,
                      }}
                    >
                      <Icon className="w-6 h-6" style={{ color: activeCase.color }} />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">{activeCase.title}</h3>
                  </div>

                  <p className="text-foreground/60 leading-relaxed mb-6">{activeCase.description}</p>

                  {/* Scenario */}
                  <div className="rounded-xl p-4 bg-surface/40 border border-glass-border mb-6">
                    <p className="text-xs font-semibold text-foreground/40 uppercase tracking-wider mb-2">
                      Example Scenario
                    </p>
                    <p className="text-sm text-foreground/70">{activeCase.scenario}</p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="md:w-56 flex flex-row md:flex-col gap-3">
                  {Object.entries(activeCase.metrics).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex-1 rounded-xl p-4 text-center"
                      style={{
                        background: `${activeCase.color}08`,
                        border: `1px solid ${activeCase.color}15`,
                      }}
                    >
                      <p className="text-xs text-foreground/40 capitalize mb-1">{key}</p>
                      <p
                        className="text-lg font-bold"
                        style={{ color: activeCase.color }}
                      >
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
