// ============================================
// AI Workflow Generator — Smart Step Generation
// ============================================
//
// Generates workflow steps for journey titles that
// don't match predefined templates. Uses keyword
// analysis + generic planning patterns.
// In production, this would call Gemini/GPT APIs.
// ============================================

import { workflowTemplates } from './journeyTemplates';

interface GeneratedStep {
  name: string;
  description: string;
  estimatedDuration: string;
  milestone: boolean;
}

// Keyword → category mapping for smart detection
const categoryKeywords: Record<string, string[]> = {
  startup: ['startup', 'business', 'entrepreneur', 'company', 'launch', 'venture', 'saas', 'product launch'],
  fitness: ['fitness', 'gym', 'workout', 'exercise', 'weight', 'muscle', 'bodybuilding', 'marathon', 'running', 'yoga'],
  coding: ['coding', 'programming', 'developer', 'software', 'web dev', 'app development', 'python', 'javascript', 'react', 'fullstack'],
  career: ['career', 'job', 'promotion', 'professional', 'resume', 'interview', 'linkedin', 'salary'],
  upsc: ['upsc', 'ias', 'civil services', 'government exam', 'ssc', 'banking exam'],
  finance: ['finance', 'investing', 'money', 'budget', 'savings', 'stock', 'mutual fund', 'wealth', 'crypto', 'trading'],
  health: ['health', 'wellness', 'mental health', 'meditation', 'diet', 'nutrition', 'sleep', 'stress', 'anxiety'],
  language: ['language', 'english', 'spanish', 'french', 'german', 'japanese', 'chinese', 'korean', 'hindi', 'learn language', 'fluent'],
};

/** Try to detect a known category from the title */
function detectCategory(title: string): string | null {
  const lower = title.toLowerCase();
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    for (const kw of keywords) {
      if (lower.includes(kw)) return category;
    }
  }
  return null;
}

/** Generate a generic learning/achievement workflow based on the title */
function generateGenericWorkflow(title: string): GeneratedStep[] {
  const topic = title.replace(/^(my|learn|master|start|build|create|develop|study|prepare for|become a?)\s*/i, '').trim() || title;

  return [
    {
      name: 'Research & Discovery',
      description: `Thoroughly research ${topic}. Understand the landscape, key concepts, best resources, and what success looks like.`,
      estimatedDuration: '2-3 days',
      milestone: true,
    },
    {
      name: 'Goal Definition',
      description: `Define clear, measurable goals for your ${topic} journey. Set realistic timelines and success criteria.`,
      estimatedDuration: '1 day',
      milestone: false,
    },
    {
      name: 'Resource Collection',
      description: `Gather all necessary resources — courses, tools, books, communities, and mentors related to ${topic}.`,
      estimatedDuration: '2 days',
      milestone: false,
    },
    {
      name: 'Foundation Building',
      description: `Start with the fundamentals of ${topic}. Build a strong base of knowledge and skills before advancing.`,
      estimatedDuration: '1-2 weeks',
      milestone: true,
    },
    {
      name: 'Structured Practice',
      description: `Engage in daily structured practice. Apply what you've learned through hands-on exercises and real-world scenarios.`,
      estimatedDuration: 'Ongoing',
      milestone: false,
    },
    {
      name: 'Intermediate Challenges',
      description: `Take on intermediate-level challenges to push your ${topic} skills further. Seek feedback and iterate.`,
      estimatedDuration: '2-3 weeks',
      milestone: true,
    },
    {
      name: 'Project / Application',
      description: `Apply your ${topic} skills to a real project or meaningful application. Document your work and results.`,
      estimatedDuration: '1-2 weeks',
      milestone: true,
    },
    {
      name: 'Review & Optimization',
      description: `Review your progress in ${topic}. Identify remaining gaps, optimize your approach, and plan next-level goals.`,
      estimatedDuration: '2-3 days',
      milestone: false,
    },
    {
      name: 'Showcase & Share',
      description: `Share your ${topic} achievements — portfolio, presentation, community contribution, or certification.`,
      estimatedDuration: '3-5 days',
      milestone: true,
    },
    {
      name: 'Continuous Growth',
      description: `Maintain and grow your ${topic} skills long-term. Stay updated, practice regularly, and mentor others.`,
      estimatedDuration: 'Ongoing',
      milestone: true,
    },
  ];
}

/**
 * Generate workflow steps for a given journey title.
 * If the title matches a known category, returns that template's steps.
 * Otherwise, generates a smart generic workflow.
 */
export function generateWorkflow(title: string): GeneratedStep[] {
  // Try to detect a known category
  const category = detectCategory(title);

  if (category && workflowTemplates[category]) {
    return workflowTemplates[category].steps.map((s) => ({
      name: s.name,
      description: s.description,
      estimatedDuration: s.estimatedDuration,
      milestone: s.milestone,
    }));
  }

  // Fallback: generate a generic workflow
  return generateGenericWorkflow(title);
}

/**
 * Check if a title matches a known category
 * Returns the category id or null
 */
export function matchCategory(title: string): string | null {
  return detectCategory(title);
}
