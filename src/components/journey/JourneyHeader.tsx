'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Trash2, Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getIconByName } from './IconPicker';
import ProgressRing from './ProgressRing';
import type { Journey } from '@/lib/journeyTypes';
import { getJourneyProgress, getEstimatedRemaining, formatDate } from '@/lib/journeyStorage';

interface JourneyHeaderProps {
  journey: Journey;
  onDelete: () => void;
}

export default function JourneyHeader({ journey, onDelete }: JourneyHeaderProps) {
  const router = useRouter();
  const Icon = getIconByName(journey.icon);
  const progress = getJourneyProgress(journey);
  const remaining = getEstimatedRemaining(journey);
  const doneCount = journey.steps.filter((s) => s.status === 'done').length;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      {/* Back button */}
      <button
        onClick={() => router.push('/')}
        className="flex items-center gap-2 text-sm text-foreground/40 hover:text-foreground transition-colors mb-6 cursor-pointer group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Journeys
      </button>

      {/* Header card */}
      <div
        className="rounded-2xl p-6 md:p-8 backdrop-blur-xl border transition-all"
        style={{
          background: `linear-gradient(135deg, ${journey.color}08, ${journey.color}03)`,
          borderColor: `${journey.color}20`,
        }}
      >
        <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          {/* Icon + Info */}
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                background: `${journey.color}15`,
                border: `1px solid ${journey.color}25`,
                boxShadow: `0 0 30px ${journey.color}15`,
              }}
            >
              <Icon className="w-8 h-8" style={{ color: journey.color }} />
            </div>
            <div className="min-w-0">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground truncate">
                {journey.name}
              </h1>
              <p className="text-sm text-foreground/40 mt-0.5 truncate">{journey.description}</p>
              <div className="flex items-center gap-3 mt-2 text-[10px] text-foreground/25">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Updated {formatDate(journey.updatedAt)}
                </span>
                <span>•</span>
                <span>{journey.steps.length} steps</span>
                <span>•</span>
                <span>{remaining}</span>
              </div>
            </div>
          </div>

          {/* Progress + Actions */}
          <div className="flex items-center gap-5 shrink-0">
            <div className="text-center">
              <ProgressRing
                progress={progress}
                size={72}
                strokeWidth={5}
                color={journey.color}
                bgColor={`${journey.color}15`}
              />
              <p className="text-[10px] text-foreground/25 mt-1.5 font-mono">
                {doneCount}/{journey.steps.length}
              </p>
            </div>

            {!journey.isDefault && (
              <button
                onClick={onDelete}
                className="p-2.5 rounded-xl text-foreground/20 hover:text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20 transition-all cursor-pointer"
                title="Delete journey"
              >
                <Trash2 className="w-4.5 h-4.5" />
              </button>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-5">
          <div className="w-full h-1.5 rounded-full bg-surface/60 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: journey.color }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
