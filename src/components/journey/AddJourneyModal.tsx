'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ChevronDown } from 'lucide-react';
import IconPicker, { getIconByName } from './IconPicker';
import ColorPicker from './ColorPicker';
import { journeyCategories } from '@/lib/journeyTemplates';
import { JourneyStorage } from '@/lib/journeyStorage';
import { matchCategory } from '@/lib/workflowGenerator';
import type { Journey, CreateJourneyForm } from '@/lib/journeyTypes';

interface AddJourneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (journey: Journey) => void;
}

export default function AddJourneyModal({ isOpen, onClose, onCreated }: AddJourneyModalProps) {
  const [form, setForm] = useState<CreateJourneyForm>({
    name: '',
    description: '',
    icon: 'Sparkles',
    color: '#8B5CF6',
    category: 'custom',
  });
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const selectedCategory = journeyCategories.find((c) => c.id === form.category);
  const PreviewIcon = getIconByName(form.icon);

  const handleNameChange = (name: string) => {
    setForm((prev) => ({ ...prev, name }));

    // Smart detection: if name matches a known category, suggest it
    const detected = matchCategory(name);
    if (detected && form.category === 'custom') {
      setForm((prev) => ({
        ...prev,
        name,
        category: detected,
        icon: journeyCategories.find((c) => c.id === detected)?.icon || prev.icon,
        color: journeyCategories.find((c) => c.id === detected)?.color || prev.color,
      }));
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    const cat = journeyCategories.find((c) => c.id === categoryId);
    setForm((prev) => ({
      ...prev,
      category: categoryId,
      icon: cat?.icon || prev.icon,
      color: cat?.color || prev.color,
    }));
    setShowCategoryDropdown(false);
  };

  const handleCreate = () => {
    if (!form.name.trim()) return;

    setIsCreating(true);

    // Small delay for the animation feel
    setTimeout(() => {
      const journey = JourneyStorage.create({
        ...form,
        description: form.description || `My ${form.name} journey`,
      });
      setIsCreating(false);
      setForm({ name: '', description: '', icon: 'Sparkles', color: '#8B5CF6', category: 'custom' });
      onCreated(journey);
      onClose();
    }, 600);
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
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-surface/95 backdrop-blur-2xl border border-glass-border shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={{ boxShadow: `0 0 80px ${form.color}15, 0 25px 50px rgba(0,0,0,0.5)` }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 pb-0">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${form.color}15`, border: `1px solid ${form.color}25` }}
                >
                  <PreviewIcon className="w-5 h-5" style={{ color: form.color }} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">Create Journey</h2>
                  <p className="text-xs text-foreground/40">Design your AI-powered journey</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-foreground/30 hover:text-foreground hover:bg-surface-light transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <div className="p-6 space-y-5">
              {/* Journey Name */}
              <div>
                <label className="block text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2">
                  Journey Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g., Master Machine Learning"
                  className="w-full px-4 py-3 rounded-xl bg-surface/60 border border-glass-border text-foreground placeholder:text-foreground/20 outline-none focus:border-neon-purple/40 transition-colors text-sm"
                  autoFocus
                />
              </div>

              {/* Category Template */}
              <div>
                <label className="block text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2">
                  Category Template
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-surface/60 border border-glass-border text-sm text-foreground cursor-pointer hover:border-neon-purple/30 transition-colors"
                  >
                    <span className={form.category === 'custom' ? 'text-foreground/30' : ''}>
                      {form.category === 'custom' ? 'Custom (AI Generated)' : selectedCategory?.name}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-foreground/30 transition-transform ${showCategoryDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {showCategoryDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="absolute top-full left-0 right-0 mt-1 rounded-xl bg-surface border border-glass-border shadow-2xl overflow-hidden z-10 max-h-56 overflow-y-auto"
                      >
                        <button
                          type="button"
                          onClick={() => { setForm((p) => ({ ...p, category: 'custom' })); setShowCategoryDropdown(false); }}
                          className="w-full flex items-center gap-3 px-4 py-3 text-left text-sm hover:bg-surface-light transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4 text-neon-purple" />
                          <div>
                            <p className="text-foreground font-medium">Custom (AI Generated)</p>
                            <p className="text-[10px] text-foreground/30">AI will generate a workflow from your title</p>
                          </div>
                        </button>
                        {journeyCategories.map((cat) => {
                          const CatIcon = getIconByName(cat.icon);
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => handleCategorySelect(cat.id)}
                              className="w-full flex items-center gap-3 px-4 py-3 text-left text-sm hover:bg-surface-light transition-colors cursor-pointer"
                            >
                              <CatIcon className="w-4 h-4" style={{ color: cat.color }} />
                              <div>
                                <p className="text-foreground font-medium">{cat.name}</p>
                                <p className="text-[10px] text-foreground/30">{cat.description}</p>
                              </div>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Icon Picker */}
              <div>
                <label className="block text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2">
                  Choose Icon
                </label>
                <IconPicker selected={form.icon} onSelect={(icon) => setForm((p) => ({ ...p, icon }))} color={form.color} />
              </div>

              {/* Color Picker */}
              <div>
                <label className="block text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2">
                  Theme Color
                </label>
                <ColorPicker selected={form.color} onSelect={(color) => setForm((p) => ({ ...p, color }))} />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="A short description of your journey..."
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl bg-surface/60 border border-glass-border text-foreground placeholder:text-foreground/20 outline-none focus:border-neon-purple/40 transition-colors text-sm resize-none"
                />
              </div>

              {/* Create Button */}
              <motion.button
                onClick={handleCreate}
                disabled={!form.name.trim() || isCreating}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-xl font-semibold text-white text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, ${form.color}, ${form.color}90)`,
                  boxShadow: `0 0 20px ${form.color}30`,
                }}
              >
                {isCreating ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.div
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    Generating Workflow...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Create Journey
                  </span>
                )}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
