'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Clock } from 'lucide-react';

interface AddStepModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (step: { name: string; description: string; estimatedDuration: string; milestone: boolean }) => void;
  color: string;
}

export default function AddStepModal({ isOpen, onClose, onAdd, color }: AddStepModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [estimatedDuration, setEstimatedDuration] = useState('');
  const [milestone, setMilestone] = useState(false);

  const handleSubmit = () => {
    if (!name.trim()) return;
    onAdd({
      name: name.trim(),
      description: description.trim() || `Complete: ${name.trim()}`,
      estimatedDuration: estimatedDuration.trim() || '1 day',
      milestone,
    });
    setName('');
    setDescription('');
    setEstimatedDuration('');
    setMilestone(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="relative w-full max-w-md rounded-2xl bg-surface/95 backdrop-blur-2xl border border-glass-border shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 pb-0">
              <h3 className="text-lg font-bold text-foreground">Add Step</h3>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-foreground/30 hover:text-foreground hover:bg-surface-light transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1.5">
                  Step Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Complete Market Research"
                  className="w-full px-3 py-2.5 rounded-xl bg-surface/60 border border-glass-border text-sm text-foreground placeholder:text-foreground/20 outline-none focus:border-neon-purple/40 transition-colors"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1.5">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What does this step involve?"
                  rows={2}
                  className="w-full px-3 py-2.5 rounded-xl bg-surface/60 border border-glass-border text-sm text-foreground placeholder:text-foreground/20 outline-none focus:border-neon-purple/40 transition-colors resize-none"
                />
              </div>

              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1.5">
                    Est. Duration
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-foreground/20" />
                    <input
                      type="text"
                      value={estimatedDuration}
                      onChange={(e) => setEstimatedDuration(e.target.value)}
                      placeholder="e.g., 1 week"
                      className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-surface/60 border border-glass-border text-sm text-foreground placeholder:text-foreground/20 outline-none focus:border-neon-purple/40 transition-colors"
                    />
                  </div>
                </div>
                <div className="flex items-end pb-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={milestone}
                      onChange={(e) => setMilestone(e.target.checked)}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-all border ${
                        milestone
                          ? 'border-neon-purple/40 bg-neon-purple/15'
                          : 'border-glass-border hover:border-foreground/20'
                      }`}
                    >
                      {milestone && <span className="text-[10px]">⭐</span>}
                    </div>
                    <span className="text-xs text-foreground/50">Milestone</span>
                  </label>
                </div>
              </div>

              <motion.button
                onClick={handleSubmit}
                disabled={!name.trim()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-xl font-semibold text-white text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                style={{
                  background: `linear-gradient(135deg, ${color}, ${color}90)`,
                  boxShadow: `0 0 20px ${color}25`,
                }}
              >
                <Plus className="w-4 h-4" />
                Add Step
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
