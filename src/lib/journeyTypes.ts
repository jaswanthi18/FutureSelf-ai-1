// ============================================
// Journey Workflow System — Type Definitions
// ============================================

export interface SubTask {
  id: string;
  name: string;
  completed: boolean;
}

export interface WorkflowStep {
  id: string;
  name: string;
  description: string;
  estimatedDuration: string; // e.g., "2 hours", "1 week"
  status: 'todo' | 'in-progress' | 'done';
  subtasks: SubTask[];
  notes: string;
  milestone: boolean;
  order: number;
}

export interface Journey {
  id: string;
  name: string;
  description: string;
  icon: string;       // Lucide icon name (e.g., 'Rocket', 'Dumbbell')
  color: string;      // Hex color (e.g., '#8B5CF6')
  category: string;   // Template category or 'custom'
  steps: WorkflowStep[];
  createdAt: string;
  updatedAt: string;
  isDefault: boolean;
}

export interface JourneyCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface WorkflowTemplate {
  category: string;
  steps: Omit<WorkflowStep, 'id' | 'status' | 'subtasks' | 'notes' | 'order'>[];
}

// Form data for creating a new journey
export interface CreateJourneyForm {
  name: string;
  description: string;
  icon: string;
  color: string;
  category: string; // template category id or 'custom'
}
