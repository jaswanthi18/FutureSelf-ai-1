'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  Check,
  Circle,
  Clock,
  Trash2,
  Edit3,
  Plus,
  MessageSquare,
  GripVertical,
  Award,
  Loader2,
} from 'lucide-react';
import type { WorkflowStep as WorkflowStepType, SubTask } from '@/lib/journeyTypes';

interface WorkflowStepProps {
  step: WorkflowStepType;
  index: number;
  totalSteps: number;
  color: string;
  onToggleStatus: () => void;
  onDelete: () => void;
  onAddSubtask: (name: string) => void;
  onToggleSubtask: (subtaskId: string) => void;
  onUpdateNotes: (notes: string) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

export default function WorkflowStep({
  step,
  index,
  totalSteps,
  color,
  onToggleStatus,
  onDelete,
  onAddSubtask,
  onToggleSubtask,
  onUpdateNotes,
  onMoveUp,
  onMoveDown,
}: WorkflowStepProps) {
  const [expanded, setExpanded] = useState(false);
  const [newSubtask, setNewSubtask] = useState('');
  const [showNotes, setShowNotes] = useState(false);

  const statusIcon = {
    todo: <Circle className="w-5 h-5 text-foreground/20" />,
    'in-progress': <Loader2 className="w-5 h-5 animate-spin" style={{ color }} />,
    done: <Check className="w-5 h-5 text-neon-green" />,
  };

  const statusLabel = {
    todo: 'To Do',
    'in-progress': 'In Progress',
    done: 'Done',
  };

  const completedSubtasks = step.subtasks.filter((s) => s.completed).length;

  const handleAddSubtask = () => {
    if (!newSubtask.trim()) return;
    onAddSubtask(newSubtask.trim());
    setNewSubtask('');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ delay: index * 0.05 }}
      className="relative"
    >
      {/* Timeline connector */}
      <div className="absolute left-6 top-0 bottom-0 flex flex-col items-center pointer-events-none">
        {index < totalSteps - 1 && (
          <div
            className="absolute top-14 w-px h-[calc(100%-3.5rem)]"
            style={{
              background: step.status === 'done'
                ? `linear-gradient(to bottom, ${color}60, ${color}20)`
                : 'linear-gradient(to bottom, rgba(139,92,246,0.15), rgba(139,92,246,0.05))',
            }}
          />
        )}
      </div>

      <div className="flex gap-4">
        {/* Status button & timeline dot */}
        <div className="relative z-10 shrink-0 pt-1">
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            onClick={onToggleStatus}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
              step.status === 'done'
                ? 'bg-neon-green/15 border border-neon-green/25'
                : step.status === 'in-progress'
                ? 'border'
                : 'bg-surface/60 border border-glass-border hover:border-foreground/20'
            }`}
            style={
              step.status === 'in-progress'
                ? { background: `${color}15`, borderColor: `${color}30` }
                : undefined
            }
            title={`Status: ${statusLabel[step.status]} — Click to change`}
          >
            {statusIcon[step.status]}
          </motion.button>
        </div>

        {/* Card */}
        <div className="flex-1 min-w-0">
          <div
            className={`rounded-2xl backdrop-blur-xl transition-all duration-300 ${
              step.status === 'done'
                ? 'bg-glass/40 border border-neon-green/15'
                : 'bg-glass border border-glass-border hover:border-foreground/10'
            }`}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 p-4 cursor-pointer"
              onClick={() => setExpanded(!expanded)}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-mono font-semibold text-foreground/25">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {step.milestone && (
                    <Award className="w-3.5 h-3.5" style={{ color }} />
                  )}
                  <span
                    className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md ${
                      step.status === 'done'
                        ? 'bg-neon-green/10 text-neon-green'
                        : step.status === 'in-progress'
                        ? 'text-white'
                        : 'bg-surface-light text-foreground/30'
                    }`}
                    style={
                      step.status === 'in-progress'
                        ? { background: `${color}20`, color }
                        : undefined
                    }
                  >
                    {statusLabel[step.status]}
                  </span>
                </div>
                <h4
                  className={`text-sm font-semibold leading-snug ${
                    step.status === 'done' ? 'text-foreground/40 line-through' : 'text-foreground'
                  }`}
                >
                  {step.name}
                </h4>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-1 text-[10px] text-foreground/25">
                  <Clock className="w-3 h-3" />
                  {step.estimatedDuration}
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-foreground/20 transition-transform ${expanded ? 'rotate-180' : ''}`}
                />
              </div>
            </div>

            {/* Expanded content */}
            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 space-y-4">
                    {/* Description */}
                    <p className="text-xs text-foreground/50 leading-relaxed">
                      {step.description}
                    </p>

                    {/* Subtasks */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-semibold text-foreground/30 uppercase tracking-wider">
                          Subtasks {step.subtasks.length > 0 && `(${completedSubtasks}/${step.subtasks.length})`}
                        </span>
                      </div>

                      {step.subtasks.length > 0 && (
                        <div className="space-y-1.5 mb-2">
                          {step.subtasks.map((sub) => (
                            <motion.div
                              key={sub.id}
                              layout
                              className="flex items-center gap-2 group"
                            >
                              <button
                                onClick={() => onToggleSubtask(sub.id)}
                                className={`w-4 h-4 rounded-md flex items-center justify-center transition-all cursor-pointer ${
                                  sub.completed
                                    ? 'bg-neon-green/15 border border-neon-green/30'
                                    : 'border border-foreground/15 hover:border-foreground/30'
                                }`}
                              >
                                {sub.completed && <Check className="w-2.5 h-2.5 text-neon-green" />}
                              </button>
                              <span
                                className={`text-xs ${
                                  sub.completed ? 'text-foreground/30 line-through' : 'text-foreground/60'
                                }`}
                              >
                                {sub.name}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {/* Add subtask input */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newSubtask}
                          onChange={(e) => setNewSubtask(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleAddSubtask()}
                          placeholder="Add a subtask..."
                          className="flex-1 px-3 py-1.5 rounded-lg bg-surface/60 border border-glass-border text-xs text-foreground placeholder:text-foreground/20 outline-none focus:border-neon-purple/30 transition-colors"
                        />
                        <button
                          onClick={handleAddSubtask}
                          disabled={!newSubtask.trim()}
                          className="p-1.5 rounded-lg text-foreground/30 hover:text-neon-purple hover:bg-neon-purple/10 transition-all disabled:opacity-30 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <button
                        onClick={() => setShowNotes(!showNotes)}
                        className="flex items-center gap-1.5 text-[10px] font-semibold text-foreground/30 uppercase tracking-wider hover:text-foreground/50 transition-colors cursor-pointer mb-2"
                      >
                        <MessageSquare className="w-3 h-3" />
                        Notes {step.notes && '•'}
                      </button>
                      <AnimatePresence>
                        {showNotes && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                          >
                            <textarea
                              value={step.notes}
                              onChange={(e) => onUpdateNotes(e.target.value)}
                              placeholder="Add notes, reflections, or reminders..."
                              rows={2}
                              className="w-full px-3 py-2 rounded-lg bg-surface/60 border border-glass-border text-xs text-foreground placeholder:text-foreground/20 outline-none focus:border-neon-purple/30 transition-colors resize-none"
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 pt-2 border-t border-glass-border">
                      <button
                        onClick={onMoveUp}
                        disabled={index === 0}
                        className="p-1.5 rounded-lg text-foreground/20 hover:text-foreground/60 hover:bg-surface-light transition-all disabled:opacity-20 cursor-pointer"
                        title="Move up"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={onMoveDown}
                        disabled={index === totalSteps - 1}
                        className="p-1.5 rounded-lg text-foreground/20 hover:text-foreground/60 hover:bg-surface-light transition-all disabled:opacity-20 cursor-pointer"
                        title="Move down"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                      <div className="flex-1" />
                      <button
                        onClick={onDelete}
                        className="p-1.5 rounded-lg text-foreground/20 hover:text-red-400 hover:bg-red-400/10 transition-all cursor-pointer"
                        title="Delete step"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
