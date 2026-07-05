'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  ShieldCheck,
  Heart,
  Briefcase,
  DollarSign,
  Star,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar, Doughnut, Radar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Filler,
  Tooltip,
  Legend
);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      labels: { color: 'rgba(226, 232, 240, 0.5)', font: { size: 11 } },
    },
    tooltip: {
      backgroundColor: 'rgba(15, 23, 42, 0.9)',
      borderColor: 'rgba(139, 92, 246, 0.3)',
      borderWidth: 1,
      titleColor: '#e2e8f0',
      bodyColor: 'rgba(226, 232, 240, 0.7)',
    },
  },
  scales: {
    x: {
      ticks: { color: 'rgba(226, 232, 240, 0.3)', font: { size: 10 } },
      grid: { color: 'rgba(139, 92, 246, 0.05)' },
    },
    y: {
      ticks: { color: 'rgba(226, 232, 240, 0.3)', font: { size: 10 } },
      grid: { color: 'rgba(139, 92, 246, 0.05)' },
    },
  },
};

const radarOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
  },
  scales: {
    r: {
      ticks: { display: false },
      grid: { color: 'rgba(139, 92, 246, 0.1)' },
      pointLabels: { color: 'rgba(226, 232, 240, 0.5)', font: { size: 10 } },
      angleLines: { color: 'rgba(139, 92, 246, 0.1)' },
    },
  },
};

const scenarios = [
  {
    id: 'optimistic',
    title: 'Optimistic Scenario',
    confidence: 78,
    color: '#10B981',
    description: 'Everything goes according to plan with favorable market conditions and strong execution.',
    recommendation: 'This path shows the highest growth potential. Focus on skill development and network building in the first 12 months to maximize this outcome.',
    financial: [150000, 180000, 250000, 350000, 500000],
    career: [65, 72, 80, 88, 95],
    risk: 'Low',
    riskScore: 25,
  },
  {
    id: 'realistic',
    title: 'Realistic Scenario',
    confidence: 91,
    color: '#3B82F6',
    description: 'A balanced outcome with expected challenges and moderate growth aligned with market averages.',
    recommendation: 'Most likely path. Build an emergency fund covering 6 months of expenses and diversify your income streams for stability.',
    financial: [150000, 165000, 200000, 260000, 340000],
    career: [65, 68, 74, 80, 86],
    risk: 'Medium',
    riskScore: 45,
  },
  {
    id: 'pessimistic',
    title: 'Pessimistic Scenario',
    confidence: 85,
    color: '#EF4444',
    description: 'Accounts for market downturns, unexpected setbacks, and slower-than-expected progress.',
    recommendation: 'Prepare contingency plans. Ensure you have fallback options and don\'t burn bridges with current opportunities.',
    financial: [150000, 140000, 155000, 180000, 220000],
    career: [65, 60, 64, 70, 75],
    risk: 'High',
    riskScore: 72,
  },
];

export default function SimulationResults() {
  const [activeScenario, setActiveScenario] = useState(1);
  const [animatedConfidence, setAnimatedConfidence] = useState(0);
  const scenario = scenarios[activeScenario];

  useEffect(() => {
    setAnimatedConfidence(0);
    const timer = setTimeout(() => {
      setAnimatedConfidence(scenario.confidence);
    }, 300);
    return () => clearTimeout(timer);
  }, [activeScenario, scenario.confidence]);

  const years = ['Now', 'Year 1', 'Year 3', 'Year 5', 'Year 10'];

  const financialData = {
    labels: years,
    datasets: scenarios.map((s) => ({
      label: s.title,
      data: s.financial,
      borderColor: s.color,
      backgroundColor: `${s.color}10`,
      fill: s.id === 'realistic',
      tension: 0.4,
      borderWidth: s.id === scenario.id ? 3 : 1,
      pointRadius: s.id === scenario.id ? 4 : 2,
    })),
  };

  const careerData = {
    labels: years,
    datasets: [
      {
        label: 'Career Growth Score',
        data: scenario.career,
        backgroundColor: `${scenario.color}40`,
        borderColor: scenario.color,
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  const healthData = {
    labels: ['Physical', 'Mental', 'Work-Life', 'Stress Mgmt', 'Social', 'Purpose'],
    datasets: [
      {
        label: 'Health Impact',
        data: [82, 75, 68, 71, 85, 90],
        backgroundColor: 'rgba(139, 92, 246, 0.15)',
        borderColor: '#8B5CF6',
        borderWidth: 2,
        pointBackgroundColor: '#8B5CF6',
      },
    ],
  };

  const riskBreakdown = {
    labels: ['Financial Risk', 'Career Risk', 'Health Risk', 'Safe Zone'],
    datasets: [
      {
        data: [scenario.riskScore, Math.max(0, scenario.riskScore - 15), Math.max(0, scenario.riskScore - 30), 100 - scenario.riskScore],
        backgroundColor: ['#EF4444', '#F59E0B', '#EC4899', '#10B98130'],
        borderColor: ['#EF4444', '#F59E0B', '#EC4899', '#10B981'],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div>
      {/* Scenario tabs */}
      <div className="flex flex-wrap gap-3 mb-8">
        {scenarios.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setActiveScenario(i)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              activeScenario === i ? 'text-white' : 'bg-surface/50 border border-glass-border text-foreground/50'
            }`}
            style={
              activeScenario === i
                ? {
                    background: `linear-gradient(135deg, ${s.color}25, ${s.color}10)`,
                    border: `1px solid ${s.color}40`,
                    boxShadow: `0 0 20px ${s.color}15`,
                  }
                : undefined
            }
          >
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
            {s.title}
          </button>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
        {/* Confidence score */}
        <GlassCard className="flex flex-col items-center justify-center text-center" glow="blue">
          <p className="text-xs font-semibold text-foreground/40 uppercase tracking-wider mb-4">
            Confidence Score
          </p>
          <div className="relative w-36 h-36 mb-4">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(139,92,246,0.1)" strokeWidth="8" />
              <circle
                cx="60" cy="60" r="52" fill="none"
                stroke={scenario.color}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 52}`}
                strokeDashoffset={`${2 * Math.PI * 52 * (1 - animatedConfidence / 100)}`}
                style={{ transition: 'stroke-dashoffset 1s ease-out' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl font-bold font-mono" style={{ color: scenario.color }}>
                {animatedConfidence}%
              </span>
            </div>
          </div>
          <p className="text-sm text-foreground/60">{scenario.description}</p>
        </GlassCard>

        {/* Financial Projection */}
        <GlassCard className="lg:col-span-2" glow="purple">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-neon-green" />
              <h3 className="text-lg font-bold text-foreground">Financial Projection</h3>
            </div>
            <span className="text-xs text-foreground/30 font-mono">Monthly Income (₹)</span>
          </div>
          <div className="h-64">
            <Line data={financialData} options={chartOptions} />
          </div>
        </GlassCard>

        {/* Career Growth */}
        <GlassCard glow="blue">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-5 h-5 text-neon-purple" />
            <h3 className="text-lg font-bold text-foreground">Career Growth</h3>
          </div>
          <div className="h-56">
            <Bar data={careerData} options={{...chartOptions, plugins: {...chartOptions.plugins, legend: { display: false }}}} />
          </div>
        </GlassCard>

        {/* Health Impact */}
        <GlassCard glow="cyan">
          <div className="flex items-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-neon-pink" />
            <h3 className="text-lg font-bold text-foreground">Health Impact</h3>
          </div>
          <div className="h-56">
            <Radar data={healthData} options={radarOptions} />
          </div>
        </GlassCard>

        {/* Risk Analysis */}
        <GlassCard glow="pink">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-neon-orange" />
            <h3 className="text-lg font-bold text-foreground">Risk Analysis</h3>
          </div>
          <div className="h-40 flex items-center justify-center mb-3">
            <Doughnut
              data={riskBreakdown}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { display: false },
                },
                cutout: '65%',
              }}
            />
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm text-foreground/50">Risk Level:</span>
            <span
              className="text-sm font-bold px-2 py-0.5 rounded"
              style={{
                color: scenario.color,
                background: `${scenario.color}15`,
              }}
            >
              {scenario.risk}
            </span>
          </div>
        </GlassCard>
      </div>

      {/* AI Recommendation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 rounded-2xl p-6 md:p-8 bg-glass backdrop-blur-xl border border-neon-purple/20"
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-neon-purple/15 border border-neon-purple/25 flex items-center justify-center shrink-0">
            <Star className="w-5 h-5 text-neon-purple" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground mb-2">AI Recommendation</h3>
            <p className="text-sm text-foreground/60 leading-relaxed mb-4">
              {scenario.recommendation}
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-1.5 text-xs text-neon-green">
                <CheckCircle2 className="w-3.5 h-3.5" />
                High growth potential
              </div>
              <div className="flex items-center gap-1.5 text-xs text-neon-orange">
                <AlertTriangle className="w-3.5 h-3.5" />
                Monitor risk factors
              </div>
              <div className="flex items-center gap-1.5 text-xs text-neon-blue">
                <ArrowRight className="w-3.5 h-3.5" />
                Action plan available
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
