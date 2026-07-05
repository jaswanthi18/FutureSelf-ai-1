'use client';

import { motion } from 'framer-motion';
import {
  Zap,
  TrendingUp,
  ShieldAlert,
  BarChart3,
  Clock,
  Brain,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
} from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import SectionHeading from '@/components/ui/SectionHeading';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Filler, Tooltip, Legend);

const stats = [
  { label: 'Decisions Analyzed', value: 2847, suffix: '', icon: Zap, color: '#8B5CF6', trend: '+12.5%', up: true },
  { label: 'Avg Confidence', value: 91.3, suffix: '%', icon: TrendingUp, color: '#3B82F6', trend: '+3.2%', up: true, decimals: 1 },
  { label: 'Risk Alerts', value: 23, suffix: '', icon: ShieldAlert, color: '#EF4444', trend: '-8.1%', up: false },
  { label: 'Simulations Run', value: 15420, suffix: '', icon: BarChart3, color: '#10B981', trend: '+24.6%', up: true },
];

const recentDecisions = [
  { title: 'Switch to Product Management', type: 'Career', confidence: 87, risk: 'Medium', status: 'completed', time: '2 hours ago', color: '#8B5CF6' },
  { title: 'Invest ₹5L in Index Funds', type: 'Investment', confidence: 93, risk: 'Low', status: 'completed', time: '5 hours ago', color: '#3B82F6' },
  { title: 'MBA from ISB Hyderabad', type: 'Education', confidence: 79, risk: 'Medium', status: 'completed', time: '1 day ago', color: '#F59E0B' },
  { title: 'Start SaaS Business', type: 'Startup', confidence: 71, risk: 'High', status: 'processing', time: '1 day ago', color: '#EF4444' },
  { title: 'Buy 2BHK in Bangalore', type: 'Lifestyle', confidence: 85, risk: 'Medium', status: 'completed', time: '3 days ago', color: '#10B981' },
];

const agents = [
  { name: 'Career Agent', status: 'active', load: 78, color: '#8B5CF6' },
  { name: 'Finance Agent', status: 'active', load: 92, color: '#3B82F6' },
  { name: 'Health Agent', status: 'idle', load: 34, color: '#EC4899' },
  { name: 'Education Agent', status: 'active', load: 61, color: '#F59E0B' },
  { name: 'Family Agent', status: 'idle', load: 15, color: '#10B981' },
  { name: 'Risk Agent', status: 'active', load: 87, color: '#EF4444' },
  { name: 'Orchestrator', status: 'active', load: 95, color: '#06B6D4' },
];

export default function DashboardPage() {
  const predictionData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Optimistic',
        data: [65, 70, 74, 80, 85, 88, 92, 95, 97, 99, 100, 100],
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.05)',
        fill: true,
        tension: 0.4,
        borderWidth: 2,
      },
      {
        label: 'Realistic',
        data: [65, 67, 70, 72, 75, 78, 80, 82, 84, 86, 88, 90],
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.05)',
        fill: true,
        tension: 0.4,
        borderWidth: 2,
      },
      {
        label: 'Pessimistic',
        data: [65, 63, 62, 64, 66, 65, 67, 69, 70, 72, 73, 75],
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.05)',
        fill: true,
        tension: 0.4,
        borderWidth: 2,
      },
    ],
  };

  const weeklyData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Simulations',
        data: [12, 19, 8, 15, 22, 30, 17],
        backgroundColor: 'rgba(139, 92, 246, 0.4)',
        borderColor: '#8B5CF6',
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const chartOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: 'rgba(226,232,240,0.5)', font: { size: 11 } } },
      tooltip: { backgroundColor: 'rgba(15,23,42,0.9)', borderColor: 'rgba(139,92,246,0.3)', borderWidth: 1, titleColor: '#e2e8f0', bodyColor: 'rgba(226,232,240,0.7)' },
    },
    scales: {
      x: { ticks: { color: 'rgba(226,232,240,0.3)' }, grid: { color: 'rgba(139,92,246,0.05)' } },
      y: { ticks: { color: 'rgba(226,232,240,0.3)' }, grid: { color: 'rgba(139,92,246,0.05)' } },
    },
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container-custom">
        <SectionHeading
          badge="Dashboard"
          title="Your Decision Intelligence Hub"
          subtitle="Track simulations, monitor AI agents, and review your decision-making patterns."
          align="left"
        />

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <GlassCard key={stat.label} delay={i * 0.05} padding="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}20` }}>
                    <Icon className="w-5 h-5" style={{ color: stat.color }} />
                  </div>
                  <span className={`text-xs font-medium flex items-center gap-0.5 ${stat.up ? 'text-neon-green' : 'text-red-400'}`}>
                    {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.trend}
                  </span>
                </div>
                <div className="text-2xl md:text-3xl font-bold text-foreground font-mono">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} />
                </div>
                <p className="text-xs text-foreground/40 mt-1">{stat.label}</p>
              </GlassCard>
            );
          })}
        </div>

        {/* Charts row */}
        <div className="grid lg:grid-cols-3 gap-4 md:gap-6 mb-8">
          <GlassCard className="lg:col-span-2" glow="purple">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-neon-blue" />
                Prediction Timeline
              </h3>
              <span className="text-xs text-foreground/30 font-mono">12 months</span>
            </div>
            <div className="h-72">
              <Line data={predictionData} options={chartOpts} />
            </div>
          </GlassCard>

          <GlassCard glow="blue">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-neon-purple" />
                Weekly Activity
              </h3>
            </div>
            <div className="h-72">
              <Bar data={weeklyData} options={{ ...chartOpts, plugins: { ...chartOpts.plugins, legend: { display: false } } }} />
            </div>
          </GlassCard>
        </div>

        {/* Bottom row */}
        <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
          {/* Recent Decisions */}
          <GlassCard glow="purple">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-neon-cyan" />
              Recent Decisions
            </h3>
            <div className="space-y-3">
              {recentDecisions.map((d) => (
                <div
                  key={d.title}
                  className="flex items-center justify-between p-3 rounded-xl bg-surface/40 border border-glass-border hover:border-foreground/10 transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate group-hover:text-neon-purple transition-colors">
                        {d.title}
                      </p>
                      <p className="text-xs text-foreground/30">{d.type} · {d.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-3">
                    <span className="text-sm font-mono font-medium" style={{ color: d.color }}>
                      {d.confidence}%
                    </span>
                    {d.status === 'completed' ? (
                      <CheckCircle2 className="w-4 h-4 text-neon-green" />
                    ) : (
                      <Activity className="w-4 h-4 text-neon-orange animate-pulse" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Agent Activity */}
          <GlassCard glow="cyan">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-neon-purple" />
              Agent Activity
            </h3>
            <div className="space-y-3">
              {agents.map((agent) => (
                <div
                  key={agent.name}
                  className="flex items-center gap-4 p-3 rounded-xl bg-surface/40 border border-glass-border"
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div className="relative">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: agent.color }} />
                      {agent.status === 'active' && (
                        <div className="absolute inset-0 w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: agent.color, opacity: 0.5 }} />
                      )}
                    </div>
                    <span className="text-sm font-medium text-foreground truncate">{agent.name}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-20 h-1.5 rounded-full bg-surface-light overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: agent.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${agent.load}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                    <span className="text-xs font-mono text-foreground/40 w-8 text-right">
                      {agent.load}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
