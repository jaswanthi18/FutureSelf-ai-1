'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Clock, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import SectionHeading from '../ui/SectionHeading';
import ProgressRing from '../journey/ProgressRing';
import AddJourneyModal from '../journey/AddJourneyModal';
import { getIconByName } from '../journey/IconPicker';
import { JourneyStorage, getJourneyProgress, getEstimatedRemaining, formatDate } from '@/lib/journeyStorage';
import type { Journey } from '@/lib/journeyTypes';

export default function UseCases() {
  const router = useRouter();
  const [journeys, setJourneys] = useState<Journey[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setJourneys(JourneyStorage.getAll());
  }, []);

  const handleCreated = (newJourney: Journey) => {
    setJourneys(JourneyStorage.getAll());
  };

  if (!mounted) {
    return (
      <section className="py-32 relative">
        <div className="container-custom">
          <SectionHeading
            badge="AI Journeys"
            title="Choose Your AI Journey"
            subtitle="Select a journey or create your own — AI generates a personalized step-by-step workflow to guide you."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-2xl bg-glass border border-glass-border animate-pulse"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="journeys" className="py-32 relative">
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon-purple/3 blur-[120px]" />

      <div className="container-custom relative z-10">
        <SectionHeading
          badge="AI Journeys"
          title="Choose Your AI Journey"
          subtitle="Select a journey or create your own — AI generates a personalized step-by-step workflow to guide you."
        />

        {/* Journey Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {journeys.map((journey, i) => {
            const Icon = getIconByName(journey.icon);
            const progress = getJourneyProgress(journey);
            const remaining = getEstimatedRemaining(journey);

            return (
              <motion.div
                key={journey.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                onClick={() => router.push(`/journeys/${journey.id}`)}
                className="group cursor-pointer rounded-2xl p-5 backdrop-blur-xl border transition-all duration-300 relative overflow-hidden"
                style={{
                  background: 'rgba(15, 23, 42, 0.6)',
                  borderColor: 'rgba(139, 92, 246, 0.15)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = `${journey.color}40`;
                  el.style.boxShadow = `0 0 30px ${journey.color}15, inset 0 0 30px ${journey.color}05`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = 'rgba(139, 92, 246, 0.15)';
                  el.style.boxShadow = 'none';
                }}
              >
                {/* Gradient top accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `linear-gradient(90deg, transparent, ${journey.color}, transparent)` }}
                />

                {/* Header: icon + progress */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${journey.color}12`,
                      border: `1px solid ${journey.color}20`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: journey.color }} />
                  </div>
                  <ProgressRing
                    progress={progress}
                    size={48}
                    strokeWidth={3}
                    color={journey.color}
                    bgColor={`${journey.color}10`}
                  />
                </div>

                {/* Name & Description */}
                <h3 className="text-base font-bold text-foreground mb-1.5 group-hover:text-white transition-colors leading-snug">
                  {journey.name}
                </h3>
                <p className="text-xs text-foreground/40 leading-relaxed mb-4 line-clamp-2">
                  {journey.description}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between text-[10px] text-foreground/25">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    <span>{remaining}</span>
                  </div>
                  <span>{formatDate(journey.updatedAt)}</span>
                </div>

                {/* Hover arrow */}
                <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0 -translate-x-2">
                  <ArrowRight className="w-4 h-4" style={{ color: journey.color }} />
                </div>
              </motion.div>
            );
          })}

          {/* ADD CUSTOM JOURNEY CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: journeys.length * 0.05 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => setShowModal(true)}
            className="group cursor-pointer rounded-2xl p-5 backdrop-blur-xl border border-dashed border-neon-purple/20 hover:border-neon-purple/40 transition-all duration-300 flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden"
            style={{ background: 'rgba(15, 23, 42, 0.3)' }}
          >
            {/* Glow on hover */}
            <div className="absolute inset-0 bg-neon-purple/3 opacity-0 group-hover:opacity-100 transition-opacity" />

            <motion.div
              className="w-16 h-16 rounded-2xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center mb-4 transition-all group-hover:bg-neon-purple/15 group-hover:border-neon-purple/30 group-hover:scale-110"
              whileHover={{ rotate: 90 }}
              transition={{ duration: 0.3 }}
            >
              <Plus className="w-7 h-7 text-neon-purple/60 group-hover:text-neon-purple transition-colors" />
            </motion.div>

            <h3 className="text-sm font-semibold text-foreground/40 group-hover:text-foreground/70 transition-colors mb-1">
              Add Custom Journey
            </h3>
            <p className="text-[10px] text-foreground/20 group-hover:text-foreground/30 transition-colors text-center">
              AI generates your workflow
            </p>
          </motion.div>
        </div>
      </div>

      {/* Add Journey Modal */}
      <AddJourneyModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onCreated={handleCreated}
      />
    </section>
  );
}
