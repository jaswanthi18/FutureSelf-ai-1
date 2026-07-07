'use client';

import { useState, useEffect, useCallback, type DragEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Award, Sparkles } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import JourneyHeader from '@/components/journey/JourneyHeader';
import WorkflowStep from '@/components/journey/WorkflowStep';
import AddStepModal from '@/components/journey/AddStepModal';
import { JourneyStorage, getJourneyProgress, getEstimatedCompletionTime, getJourneyNextStepRecommendation } from '@/lib/journeyStorage';
import type { Journey } from '@/lib/journeyTypes';

export default function JourneyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const journeyId = params.id as string;

  const [journey, setJourney] = useState<Journey | null>(null);
  const [showAddStep, setShowAddStep] = useState(false);
  const [draggingStepId, setDraggingStepId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const j = JourneyStorage.getById(journeyId);
    if (j) {
      setJourney(j);
    }
  }, [journeyId]);

  const refresh = useCallback(() => {
    const j = JourneyStorage.getById(journeyId);
    if (j) setJourney(j);
  }, [journeyId]);

  const handleToggleStatus = (stepId: string) => {
    JourneyStorage.toggleStep(journeyId, stepId);
    refresh();
  };

  const handleDeleteStep = (stepId: string) => {
    JourneyStorage.deleteStep(journeyId, stepId);
    refresh();
  };

  const handleAddSubtask = (stepId: string, name: string) => {
    JourneyStorage.addSubtask(journeyId, stepId, name);
    refresh();
  };

  const handleDragStart = useCallback((stepId: string) => {
    setDraggingStepId(stepId);
  }, []);

  const handleDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  }, []);

  const handleDropOnStep = useCallback(
    (targetStepId: string) => {
      if (!journey || !draggingStepId || draggingStepId === targetStepId) return;

      const reordered = [...journey.steps];
      const sourceIndex = reordered.findIndex((step) => step.id === draggingStepId);
      const targetIndex = reordered.findIndex((step) => step.id === targetStepId);
      if (sourceIndex === -1 || targetIndex === -1) return;

      const [movedStep] = reordered.splice(sourceIndex, 1);
      reordered.splice(targetIndex, 0, movedStep);

      const updated = JourneyStorage.reorderSteps(journey.id, reordered);
      if (updated) setJourney(updated);
      setDraggingStepId(null);
    },
    [draggingStepId, journey],
  );

  const handleToggleSubtask = (stepId: string, subtaskId: string) => {
    JourneyStorage.toggleSubtask(journeyId, stepId, subtaskId);
    refresh();
  };

  const handleUpdateNotes = (stepId: string, notes: string) => {
    JourneyStorage.updateNotes(journeyId, stepId, notes);
    refresh();
  };

  const handleMoveStep = (stepId: string, direction: 'up' | 'down') => {
    JourneyStorage.reorderStep(journeyId, stepId, direction);
    refresh();
  };

  const handleAddStep = (step: { name: string; description: string; estimatedDuration: string; milestone: boolean }) => {
    JourneyStorage.addStep(journeyId, {
      ...step,
      status: 'todo',
      subtasks: [],
      notes: '',
    });
    refresh();
  };

  const handleDeleteJourney = () => {
    if (journey) {
      JourneyStorage.delete(journey.id);
      router.push('/');
    }
  };

  if (!mounted) {
    return (
      <div className="pt-24 pb-20 min-h-screen">
        <div className="container-custom">
          <div className="h-48 rounded-2xl bg-glass border border-glass-border animate-pulse mb-8" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 rounded-2xl bg-glass border border-glass-border animate-pulse mb-3 ml-16" />
          ))}
        </div>
      </div>
    );
  }

  if (!journey) {
    return (
      <div className="pt-24 pb-20 min-h-screen">
        <div className="container-custom text-center py-32">
          <Sparkles className="w-12 h-12 text-neon-purple/30 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Journey Not Found</h2>
          <p className="text-foreground/40 mb-6">This journey may have been deleted.</p>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-2.5 rounded-xl bg-neon-purple/15 border border-neon-purple/25 text-sm text-neon-purple font-medium hover:bg-neon-purple/20 transition-all cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const doneCount = journey.steps.filter((s) => s.status === 'done').length;
  const milestonesDone = journey.steps.filter((s) => s.milestone && s.status === 'done').length;
  const totalMilestones = journey.steps.filter((s) => s.milestone).length;
  const estimatedCompletion = getEstimatedCompletionTime(journey);
  const nextRecommendation = getJourneyNextStepRecommendation(journey);
  const nextStep = journey.steps.find((s) => s.status !== 'done');

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container-custom max-w-3xl">
        {/* Header */}
        <JourneyHeader journey={journey} onDelete={handleDeleteJourney} />

        {/* Insights panel */}
        <div className="grid gap-4 mb-6 md:grid-cols-[1.4fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl p-5 border border-glass-border bg-glass/80 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-foreground">AI Workflow Insights</p>
                <p className="text-xs text-foreground/40 mt-1">
                  Progress, time estimate, and the next recommended step.
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-[0.25em] text-foreground/40">Completion</p>
                <p className="text-2xl font-bold text-white">{getJourneyProgress(journey)}%</p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-surface/70 p-4 border border-glass-border">
                <p className="text-[10px] uppercase tracking-[0.25em] text-foreground/40 mb-2">Remaining</p>
                <p className="text-sm text-foreground">{journey.steps.filter((s) => s.status !== 'done').length} remaining step{journey.steps.filter((s) => s.status !== 'done').length !== 1 ? 's' : ''}</p>
              </div>
              <div className="rounded-3xl bg-surface/70 p-4 border border-glass-border">
                <p className="text-[10px] uppercase tracking-[0.25em] text-foreground/40 mb-2">Estimated time</p>
                <p className="text-sm text-foreground">{estimatedCompletion}</p>
              </div>
            </div>

            <div className="mt-5 rounded-3xl bg-surface/70 p-4 border border-glass-border">
              <p className="text-[10px] uppercase tracking-[0.25em] text-foreground/40 mb-2">AI recommendation</p>
              <p className="text-sm text-foreground leading-relaxed">{nextRecommendation}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="rounded-3xl p-5 border border-glass-border bg-glass/80 backdrop-blur-xl"
          >
            <p className="text-sm font-semibold text-foreground">Next step</p>
            <h3 className="mt-3 text-lg font-semibold text-white">{nextStep ? nextStep.name : 'All set!'}</h3>
            <p className="mt-2 text-sm text-foreground/40 leading-relaxed">
              {nextStep ? nextStep.description : 'You have completed every step in this journey.'}
            </p>
          </motion.div>
        </div>

        {/* Milestones summary */}
        {totalMilestones > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-2 mb-6 px-4 py-2.5 rounded-xl bg-surface/40 border border-glass-border"
          >
            <Award className="w-4 h-4" style={{ color: journey.color }} />
            <span className="text-xs text-foreground/40">
              <span className="font-semibold text-foreground/60">{milestonesDone}/{totalMilestones}</span> milestones achieved
            </span>
            <div className="flex-1" />
            <div className="flex gap-1">
              {journey.steps
                .filter((s) => s.milestone)
                .map((s) => (
                  <div
                    key={s.id}
                    className="w-2 h-2 rounded-full transition-all"
                    style={{
                      backgroundColor: s.status === 'done' ? journey.color : `${journey.color}25`,
                    }}
                  />
                ))}
            </div>
          </motion.div>
        )}

        {/* Workflow Steps */}
        <div className="space-y-3">
          <AnimatePresence>
            {journey.steps.map((step, i) => (
              <div
                key={step.id}
                draggable
                onDragStart={() => handleDragStart(step.id)}
                onDragOver={handleDragOver}
                onDrop={() => handleDropOnStep(step.id)}
                onDragEnd={() => setDraggingStepId(null)}
                className={`rounded-3xl transition-all ${draggingStepId === step.id ? 'ring-1 ring-neon-purple/30 bg-surface/80' : ''}`}
              >
                <WorkflowStep
                  step={step}
                  index={i}
                  totalSteps={journey.steps.length}
                  color={journey.color}
                  onToggleStatus={() => handleToggleStatus(step.id)}
                  onDelete={() => handleDeleteStep(step.id)}
                  onAddSubtask={(name) => handleAddSubtask(step.id, name)}
                  onToggleSubtask={(subtaskId) => handleToggleSubtask(step.id, subtaskId)}
                  onUpdateNotes={(notes) => handleUpdateNotes(step.id, notes)}
                  onMoveUp={() => handleMoveStep(step.id, 'up')}
                  onMoveDown={() => handleMoveStep(step.id, 'down')}
                />
              </div>
            ))}
          </AnimatePresence>
        </div>

        {/* Add Step Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 ml-16"
        >
          <button
            onClick={() => setShowAddStep(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-dashed border-glass-border hover:border-neon-purple/30 text-foreground/30 hover:text-neon-purple text-sm transition-all cursor-pointer group"
          >
            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
            Add Step
          </button>
        </motion.div>

        {/* Completion celebration */}
        {doneCount === journey.steps.length && journey.steps.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-12 text-center py-12 rounded-2xl border backdrop-blur-xl"
            style={{
              background: `linear-gradient(135deg, ${journey.color}08, ${journey.color}03)`,
              borderColor: `${journey.color}25`,
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-5xl mb-4"
            >
              🎉
            </motion.div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Journey Complete!</h3>
            <p className="text-foreground/40 text-sm">
              You&apos;ve completed all {journey.steps.length} steps. Amazing work!
            </p>
          </motion.div>
        )}
      </div>

      {/* Add Step Modal */}
      <AddStepModal
        isOpen={showAddStep}
        onClose={() => setShowAddStep(false)}
        onAdd={handleAddStep}
        color={journey.color}
      />
    </div>
  );
}
