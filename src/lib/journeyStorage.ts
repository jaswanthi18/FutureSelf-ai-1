// ============================================
// Journey Storage Service — localStorage CRUD
// ============================================

import { Journey, WorkflowStep, SubTask, CreateJourneyForm } from './journeyTypes';
import { defaultJourneys, workflowTemplates } from './journeyTemplates';
import { generateWorkflow } from './workflowGenerator';

const STORAGE_KEY = 'futureself_journeys';

// ---- Helpers ----

function generateId(): string {
  return `journey-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

function generateStepId(): string {
  return `step-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

function generateSubtaskId(): string {
  return `sub-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

function now(): string {
  return new Date().toISOString();
}

/** Optional database sync; only works when a backend route is configured. */
function syncJourneyToDatabase(journey: Journey): void {
  if (typeof window === 'undefined') return;
  if (!process.env.NEXT_PUBLIC_JOURNEY_API) return;

  fetch(process.env.NEXT_PUBLIC_JOURNEY_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(journey),
  }).catch(() => {
    // Silence failures when no database endpoint is available.
  });
}

/** Convert a template's steps into full WorkflowStep objects */
function templateToSteps(category: string): WorkflowStep[] {
  const template = workflowTemplates[category];
  if (!template) return [];

  return template.steps.map((s, i) => ({
    id: generateStepId(),
    name: s.name,
    description: s.description,
    estimatedDuration: s.estimatedDuration,
    status: 'todo' as const,
    subtasks: [],
    notes: '',
    milestone: s.milestone,
    order: i,
  }));
}

/** Initialize default journeys on first visit */
function initDefaults(): Journey[] {
  const timestamp = now();
  return defaultJourneys.map((dj) => ({
    ...dj,
    steps: templateToSteps(dj.category),
    createdAt: timestamp,
    updatedAt: timestamp,
  }));
}

// ---- Public API ----

export const JourneyStorage = {
  /** Get all journeys (initializes defaults if empty) */
  getAll(): Journey[] {
    if (typeof window === 'undefined') return [];

    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const defaults = initDefaults();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
      return defaults;
    }

    try {
      return JSON.parse(raw) as Journey[];
    } catch {
      const defaults = initDefaults();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
      return defaults;
    }
  },

  /** Get a single journey by ID */
  getById(id: string): Journey | undefined {
    return this.getAll().find((j) => j.id === id);
  },

  /** Create a new journey from form data */
  create(form: CreateJourneyForm): Journey {
    const all = this.getAll();

    // Generate steps from template or AI generator
    let steps: WorkflowStep[];
    if (form.category !== 'custom' && workflowTemplates[form.category]) {
      steps = templateToSteps(form.category);
    } else {
      steps = generateWorkflow(form.name).map((s, i) => ({
        id: generateStepId(),
        name: s.name,
        description: s.description,
        estimatedDuration: s.estimatedDuration,
        status: 'todo' as const,
        subtasks: [],
        notes: '',
        milestone: s.milestone,
        order: i,
      }));
    }

    const journey: Journey = {
      id: generateId(),
      name: form.name,
      description: form.description,
      icon: form.icon,
      color: form.color,
      category: form.category,
      steps,
      createdAt: now(),
      updatedAt: now(),
      isDefault: false,
    };

    all.push(journey);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    syncJourneyToDatabase(journey);
    return journey;
  },

  /** Save a full journey (update) */
  save(journey: Journey): void {
    const all = this.getAll();
    const idx = all.findIndex((j) => j.id === journey.id);
    if (idx !== -1) {
      all[idx] = { ...journey, updatedAt: now() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      syncJourneyToDatabase(all[idx]);
    }
  },

  /** Delete a journey */
  delete(id: string): void {
    const all = this.getAll().filter((j) => j.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  },

  /** Toggle a step's status */
  toggleStep(journeyId: string, stepId: string): Journey | undefined {
    const journey = this.getById(journeyId);
    if (!journey) return;

    const step = journey.steps.find((s) => s.id === stepId);
    if (!step) return;

    if (step.status === 'done') {
      step.status = 'todo';
    } else if (step.status === 'todo') {
      step.status = 'in-progress';
    } else {
      step.status = 'done';
    }

    this.save(journey);
    return journey;
  },

  /** Toggle a subtask's completion */
  toggleSubtask(journeyId: string, stepId: string, subtaskId: string): Journey | undefined {
    const journey = this.getById(journeyId);
    if (!journey) return;

    const step = journey.steps.find((s) => s.id === stepId);
    if (!step) return;

    const sub = step.subtasks.find((st) => st.id === subtaskId);
    if (sub) sub.completed = !sub.completed;

    this.save(journey);
    return journey;
  },

  /** Add a new step to a journey */
  addStep(journeyId: string, step: Omit<WorkflowStep, 'id' | 'order'>): Journey | undefined {
    const journey = this.getById(journeyId);
    if (!journey) return;

    journey.steps.push({
      ...step,
      id: generateStepId(),
      order: journey.steps.length,
    });

    this.save(journey);
    return journey;
  },

  /** Update a step */
  updateStep(journeyId: string, stepId: string, updates: Partial<WorkflowStep>): Journey | undefined {
    const journey = this.getById(journeyId);
    if (!journey) return;

    const idx = journey.steps.findIndex((s) => s.id === stepId);
    if (idx === -1) return;

    journey.steps[idx] = { ...journey.steps[idx], ...updates };
    this.save(journey);
    return journey;
  },

  /** Delete a step */
  deleteStep(journeyId: string, stepId: string): Journey | undefined {
    const journey = this.getById(journeyId);
    if (!journey) return;

    journey.steps = journey.steps
      .filter((s) => s.id !== stepId)
      .map((s, i) => ({ ...s, order: i }));

    this.save(journey);
    return journey;
  },

  /** Add a subtask to a step */
  addSubtask(journeyId: string, stepId: string, name: string): Journey | undefined {
    const journey = this.getById(journeyId);
    if (!journey) return;

    const step = journey.steps.find((s) => s.id === stepId);
    if (!step) return;

    step.subtasks.push({ id: generateSubtaskId(), name, completed: false });
    this.save(journey);
    return journey;
  },

  /** Update step notes */
  updateNotes(journeyId: string, stepId: string, notes: string): Journey | undefined {
    const journey = this.getById(journeyId);
    if (!journey) return;

    const step = journey.steps.find((s) => s.id === stepId);
    if (step) step.notes = notes;

    this.save(journey);
    return journey;
  },

  /** Move a step up or down */
  reorderStep(journeyId: string, stepId: string, direction: 'up' | 'down'): Journey | undefined {
    const journey = this.getById(journeyId);
    if (!journey) return;

    const idx = journey.steps.findIndex((s) => s.id === stepId);
    if (idx === -1) return;

    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= journey.steps.length) return;

    // Swap
    [journey.steps[idx], journey.steps[targetIdx]] = [journey.steps[targetIdx], journey.steps[idx]];

    // Reindex order
    journey.steps.forEach((s, i) => { s.order = i; });

    this.save(journey);
    return journey;
  },

  /** Reorder steps by drag-and-drop */
  reorderSteps(journeyId: string, newSteps: WorkflowStep[]): Journey | undefined {
    const journey = this.getById(journeyId);
    if (!journey) return;

    journey.steps = newSteps.map((step, index) => ({ ...step, order: index }));
    this.save(journey);
    return journey;
  },
};

// ---- Utility functions ----

/** Calculate completion percentage for a journey */
function parseEstimatedDuration(duration: string): number {
  const lower = duration.toLowerCase();

  if (/ongoing|daily|weekly|monthly|annual|annually|continuous|as needed|continuous/i.test(lower)) {
    return 7;
  }

  const match = duration.match(/(\d+(?:\.\d+)?)/);
  if (!match) return 3;

  const value = parseFloat(match[1]);
  if (lower.includes('year')) return value * 365;
  if (lower.includes('month')) return value * 30;
  if (lower.includes('week')) return value * 7;
  if (lower.includes('day')) return value;
  if (lower.includes('hour')) return Math.max(1, value / 8);

  return value;
}

export function getJourneyProgress(journey: Journey): number {
  if (journey.steps.length === 0) return 0;
  const done = journey.steps.filter((s) => s.status === 'done').length;
  return Math.round((done / journey.steps.length) * 100);
}

/** Get estimated remaining time */
export function getEstimatedRemaining(journey: Journey): string {
  const remaining = journey.steps.filter((s) => s.status !== 'done');
  if (remaining.length === 0) return 'Complete!';
  if (remaining.length === journey.steps.length) return `${remaining.length} steps remaining`;
  return `${remaining.length} step${remaining.length > 1 ? 's' : ''} remaining`;
}

/** Get a simple estimated completion time based on remaining steps */
export function getEstimatedCompletionTime(journey: Journey): string {
  const remaining = journey.steps.filter((s) => s.status !== 'done');
  if (remaining.length === 0) return 'Completed';

  if (remaining.some((step) => /ongoing|daily|weekly|monthly|annual|annually|continuous/i.test(step.estimatedDuration))) {
    return 'Ongoing progress';
  }

  const totalDays = remaining.reduce((sum, step) => sum + parseEstimatedDuration(step.estimatedDuration), 0);
  if (totalDays <= 3) return 'A few days';
  if (totalDays <= 14) return `${Math.round(totalDays)} days`;
  if (totalDays <= 60) return `${Math.round(totalDays / 7)} weeks`;
  if (totalDays <= 365) return `${Math.round(totalDays / 30)} months`;

  return 'Long-term plan';
}

export function getJourneyNextStepRecommendation(journey: Journey): string {
  const nextStep = journey.steps.find((s) => s.status !== 'done');
  if (!nextStep) return 'You have completed every step — great work!';

  return `Start with “${nextStep.name}”. ${nextStep.description.split('. ')[0]}${nextStep.description.endsWith('.') ? '' : '.'}`;
}

/** Format a date string for display */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();

  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;

  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}
