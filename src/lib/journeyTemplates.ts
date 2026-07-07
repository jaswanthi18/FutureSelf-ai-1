// ============================================
// Journey Workflow Templates — Data-Driven
// ============================================

import { JourneyCategory, WorkflowTemplate, Journey } from './journeyTypes';

// ---- Available categories for the Add Journey modal ----
export const journeyCategories: JourneyCategory[] = [
  { id: 'startup', name: 'Startup', icon: 'Rocket', color: '#EF4444', description: 'Launch your startup from idea to market' },
  { id: 'fitness', name: 'Fitness', icon: 'Dumbbell', color: '#10B981', description: 'Transform your health and fitness' },
  { id: 'coding', name: 'Coding', icon: 'Code', color: '#3B82F6', description: 'Master programming skills' },
  { id: 'career', name: 'Career', icon: 'Briefcase', color: '#8B5CF6', description: 'Accelerate your career growth' },
  { id: 'upsc', name: 'UPSC', icon: 'BookOpen', color: '#F59E0B', description: 'Prepare for UPSC examinations' },
  { id: 'finance', name: 'Finance', icon: 'DollarSign', color: '#06B6D4', description: 'Master your personal finances' },
  { id: 'health', name: 'Health', icon: 'Heart', color: '#EC4899', description: 'Improve your overall wellness' },
  { id: 'language', name: 'Language Learning', icon: 'Languages', color: '#F97316', description: 'Learn a new language fluently' },
];

// ---- Workflow step templates (8 steps each) ----
export const workflowTemplates: Record<string, WorkflowTemplate> = {
  startup: {
    category: 'startup',
    steps: [
      { name: 'Idea Validation', description: 'Validate your business idea through customer discovery interviews, surveys, and market signals. Identify your target audience and their pain points.', estimatedDuration: '1 week', milestone: true },
      { name: 'Market Research', description: 'Analyze market size, trends, growth potential, and target demographics. Understand the TAM, SAM, and SOM for your product.', estimatedDuration: '1 week', milestone: false },
      { name: 'Competitor Analysis', description: 'Identify direct and indirect competitors. Analyze their strengths, weaknesses, pricing, and market positioning.', estimatedDuration: '3 days', milestone: false },
      { name: 'MVP Planning', description: 'Define the minimum viable product features. Create user stories, wireframes, and a development roadmap.', estimatedDuration: '1 week', milestone: true },
      { name: 'Prototype Development', description: 'Build a functional prototype or MVP. Focus on core features that solve the primary user pain point.', estimatedDuration: '2-4 weeks', milestone: true },
      { name: 'Customer Feedback', description: 'Launch beta testing with early adopters. Collect feedback, identify bugs, and iterate on the product.', estimatedDuration: '2 weeks', milestone: false },
      { name: 'Launch Strategy', description: 'Plan your go-to-market strategy including marketing channels, pricing strategy, and launch timeline.', estimatedDuration: '1 week', milestone: true },
      { name: 'Growth Plan', description: 'Define growth metrics, acquisition channels, retention strategies, and scaling plans for post-launch.', estimatedDuration: '1 week', milestone: false },
    ],
  },
  fitness: {
    category: 'fitness',
    steps: [
      { name: 'Health Assessment', description: 'Complete a comprehensive health assessment including BMI, body measurements, fitness level tests, and health history review.', estimatedDuration: '1 day', milestone: true },
      { name: 'Goal Setting', description: 'Define SMART fitness goals — specific, measurable targets for weight, strength, endurance, or flexibility.', estimatedDuration: '1 day', milestone: false },
      { name: 'Workout Plan', description: 'Create a personalized workout schedule based on your goals, available time, equipment access, and fitness level.', estimatedDuration: '2 days', milestone: true },
      { name: 'Nutrition Plan', description: 'Design a meal plan with proper macronutrient ratios, calorie targets, meal timing, and hydration goals.', estimatedDuration: '2 days', milestone: false },
      { name: 'Daily Tracking', description: 'Start logging daily workouts, meals, water intake, sleep quality, and energy levels consistently.', estimatedDuration: 'Ongoing', milestone: false },
      { name: 'Weekly Review', description: 'Review weekly progress against goals. Adjust workout intensity, nutrition, and recovery as needed.', estimatedDuration: 'Weekly', milestone: false },
      { name: 'Progress Analytics', description: 'Analyze trends in your fitness data — strength gains, weight changes, endurance improvements, and body composition.', estimatedDuration: 'Monthly', milestone: true },
      { name: 'Goal Achievement', description: 'Celebrate milestones reached, set new challenging goals, and transition to a sustainable maintenance plan.', estimatedDuration: '1 day', milestone: true },
    ],
  },
  coding: {
    category: 'coding',
    steps: [
      { name: 'Skill Assessment', description: 'Evaluate your current programming skills, languages known, areas of interest, and identify knowledge gaps.', estimatedDuration: '1 day', milestone: true },
      { name: 'Learning Roadmap', description: 'Create a structured learning path with courses, tutorials, books, and resources prioritized by importance.', estimatedDuration: '2 days', milestone: false },
      { name: 'Daily Practice', description: 'Commit to daily coding practice — solve problems on LeetCode, HackerRank, or build small utilities.', estimatedDuration: 'Ongoing', milestone: false },
      { name: 'Mini Projects', description: 'Build 3-5 small projects that demonstrate different skills — CRUD apps, APIs, CLI tools, or algorithms.', estimatedDuration: '2-4 weeks', milestone: true },
      { name: 'Portfolio Building', description: 'Create a polished portfolio website showcasing your projects, contributions, and technical writing.', estimatedDuration: '1 week', milestone: true },
      { name: 'Interview Preparation', description: 'Practice data structures, algorithms, system design, and behavioral questions. Study company-specific patterns.', estimatedDuration: '2-4 weeks', milestone: false },
      { name: 'Mock Interviews', description: 'Conduct mock technical interviews with peers or platforms like Pramp. Practice explaining your thought process.', estimatedDuration: '1-2 weeks', milestone: true },
      { name: 'Job Applications', description: 'Apply to target companies, customize resumes, write cover letters, and track application status.', estimatedDuration: '2-4 weeks', milestone: true },
    ],
  },
  career: {
    category: 'career',
    steps: [
      { name: 'Self Assessment', description: 'Evaluate your strengths, weaknesses, values, interests, and career aspirations through structured reflection.', estimatedDuration: '2 days', milestone: true },
      { name: 'Skill Gap Analysis', description: 'Compare your current skills with requirements of your target role. Identify gaps and create a development plan.', estimatedDuration: '2 days', milestone: false },
      { name: 'Resume Building', description: 'Craft a compelling, ATS-optimized resume highlighting achievements, impact metrics, and relevant experience.', estimatedDuration: '3 days', milestone: true },
      { name: 'Certifications', description: 'Pursue relevant industry certifications that boost credibility and demonstrate expertise in your target domain.', estimatedDuration: '2-8 weeks', milestone: true },
      { name: 'Internship Search', description: 'Research and apply for internships or entry-level positions that provide relevant experience and mentorship.', estimatedDuration: '2-4 weeks', milestone: false },
      { name: 'Networking', description: 'Build professional connections through LinkedIn, industry events, meetups, and informational interviews.', estimatedDuration: 'Ongoing', milestone: false },
      { name: 'Interview Practice', description: 'Prepare for behavioral and technical interviews. Practice STAR method responses and industry-specific scenarios.', estimatedDuration: '1-2 weeks', milestone: true },
      { name: 'Career Growth', description: 'Set long-term career goals, find mentors, plan for promotions, and develop leadership skills.', estimatedDuration: 'Ongoing', milestone: false },
    ],
  },
  upsc: {
    category: 'upsc',
    steps: [
      { name: 'Syllabus Analysis', description: 'Thoroughly analyze the UPSC syllabus for Prelims, Mains, and Interview. Understand paper patterns and marking schemes.', estimatedDuration: '2 days', milestone: true },
      { name: 'Study Plan', description: 'Create a detailed month-by-month study plan covering all subjects. Allocate time based on weightage and difficulty.', estimatedDuration: '3 days', milestone: true },
      { name: 'Daily Targets', description: 'Set and follow daily study targets — pages to read, notes to make, questions to solve, and revisions to complete.', estimatedDuration: 'Ongoing', milestone: false },
      { name: 'Current Affairs', description: 'Stay updated with daily current affairs through newspapers, magazines, and curated sources. Maintain a current affairs notebook.', estimatedDuration: 'Daily', milestone: false },
      { name: 'Revision Schedule', description: 'Implement spaced repetition for revision. Create concise notes and flashcards for quick revision cycles.', estimatedDuration: 'Weekly', milestone: false },
      { name: 'Mock Tests', description: 'Take regular full-length mock tests for Prelims and Mains. Analyze performance and identify weak areas.', estimatedDuration: 'Weekly', milestone: true },
      { name: 'Performance Analysis', description: 'Track scores across mock tests, identify patterns in mistakes, and adjust study strategy accordingly.', estimatedDuration: 'Bi-weekly', milestone: true },
      { name: 'Final Preparation', description: 'Intensive revision, answer writing practice, and mental preparation in the weeks leading up to the exam.', estimatedDuration: '2-4 weeks', milestone: true },
    ],
  },
  finance: {
    category: 'finance',
    steps: [
      { name: 'Income Analysis', description: 'Map all income sources — salary, freelance, investments, passive income. Understand your total earning potential.', estimatedDuration: '1 day', milestone: true },
      { name: 'Expense Tracking', description: 'Track every expense for a month. Categorize into needs, wants, and savings. Identify spending leaks.', estimatedDuration: '1 month', milestone: false },
      { name: 'Budget Planning', description: 'Create a monthly budget using the 50/30/20 rule or zero-based budgeting. Set spending limits per category.', estimatedDuration: '2 days', milestone: true },
      { name: 'Savings Goals', description: 'Define short-term and long-term savings goals — emergency fund, vacation, down payment, retirement.', estimatedDuration: '1 day', milestone: false },
      { name: 'Investment Plan', description: 'Research investment options — mutual funds, stocks, FDs, PPF, NPS. Create a diversified portfolio strategy.', estimatedDuration: '1 week', milestone: true },
      { name: 'Risk Assessment', description: 'Evaluate your risk tolerance, insurance needs, and create a risk management plan for your financial portfolio.', estimatedDuration: '2 days', milestone: false },
      { name: 'Monthly Reports', description: 'Generate monthly financial reports tracking income, expenses, savings rate, investment returns, and net worth.', estimatedDuration: 'Monthly', milestone: true },
      { name: 'Financial Growth', description: 'Review annual financial progress, rebalance investments, update goals, and plan for the next fiscal year.', estimatedDuration: 'Annually', milestone: true },
    ],
  },
  health: {
    category: 'health',
    steps: [
      { name: 'Health Check', description: 'Complete a comprehensive health check-up including blood work, vitals, and preventive screenings.', estimatedDuration: '1 day', milestone: true },
      { name: 'Lifestyle Assessment', description: 'Evaluate your current lifestyle — diet quality, exercise frequency, sleep patterns, stress levels, and habits.', estimatedDuration: '2 days', milestone: false },
      { name: 'Goal Setting', description: 'Set specific health goals — weight management, better sleep, reduced stress, improved energy, or chronic condition management.', estimatedDuration: '1 day', milestone: true },
      { name: 'Nutrition', description: 'Design a balanced nutrition plan focusing on whole foods, proper hydration, and meal timing for your goals.', estimatedDuration: '3 days', milestone: false },
      { name: 'Exercise', description: 'Start a sustainable exercise routine — mix of cardio, strength training, flexibility, and recovery activities.', estimatedDuration: 'Ongoing', milestone: false },
      { name: 'Sleep Tracking', description: 'Optimize sleep hygiene — consistent schedule, dark room, no screens before bed. Track sleep quality and duration.', estimatedDuration: 'Ongoing', milestone: false },
      { name: 'Progress Review', description: 'Monthly review of all health metrics — weight, energy levels, sleep quality, mood, and fitness improvements.', estimatedDuration: 'Monthly', milestone: true },
      { name: 'Long-term Maintenance', description: 'Transition to a sustainable, long-term health maintenance plan. Build habits that last a lifetime.', estimatedDuration: 'Ongoing', milestone: true },
    ],
  },
  language: {
    category: 'language',
    steps: [
      { name: 'Level Assessment', description: 'Determine your current proficiency level (A1-C2) through placement tests and self-evaluation of reading, writing, listening, and speaking.', estimatedDuration: '1 day', milestone: true },
      { name: 'Learning Plan', description: 'Create a structured learning plan with daily goals, resources (apps, courses, books), and milestone targets.', estimatedDuration: '2 days', milestone: false },
      { name: 'Vocabulary', description: 'Build core vocabulary using spaced repetition (Anki/flashcards). Target 20-30 new words per week with context.', estimatedDuration: 'Ongoing', milestone: false },
      { name: 'Grammar', description: 'Study grammar rules systematically — start with basics and progress to complex structures. Practice through exercises.', estimatedDuration: '2-4 weeks', milestone: true },
      { name: 'Speaking Practice', description: 'Practice speaking daily — language exchange partners, tutors, shadowing, or talking to yourself in the target language.', estimatedDuration: 'Daily', milestone: false },
      { name: 'Listening Practice', description: 'Immerse in native content — podcasts, music, movies, TV shows. Practice active listening with note-taking.', estimatedDuration: 'Daily', milestone: false },
      { name: 'Mock Conversations', description: 'Engage in realistic conversations on diverse topics. Simulate real-life scenarios like ordering food, interviews, or debates.', estimatedDuration: 'Weekly', milestone: true },
      { name: 'Fluency Evaluation', description: 'Take a proficiency test (DELF, JLPT, HSK, etc.) or have a native speaker evaluate your fluency level.', estimatedDuration: '1 day', milestone: true },
    ],
  },
};

// ---- 6 Default journeys shown on homepage ----
export const defaultJourneys: Omit<Journey, 'steps' | 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'default-startup',
    name: 'Launch a Startup',
    description: 'From idea validation to growth strategy — build your startup step by step.',
    icon: 'Rocket',
    color: '#EF4444',
    category: 'startup',
    isDefault: true,
  },
  {
    id: 'default-fitness',
    name: 'Fitness Transformation',
    description: 'Achieve your fitness goals with a structured workout and nutrition plan.',
    icon: 'Dumbbell',
    color: '#10B981',
    category: 'fitness',
    isDefault: true,
  },
  {
    id: 'default-coding',
    name: 'Master Coding',
    description: 'From beginner to job-ready developer with a structured learning path.',
    icon: 'Code',
    color: '#3B82F6',
    category: 'coding',
    isDefault: true,
  },
  {
    id: 'default-career',
    name: 'Career Growth',
    description: 'Accelerate your career with self-assessment, skills, and strategic networking.',
    icon: 'Briefcase',
    color: '#8B5CF6',
    category: 'career',
    isDefault: true,
  },
  {
    id: 'default-upsc',
    name: 'UPSC Preparation',
    description: 'Structured preparation plan from syllabus analysis to exam day.',
    icon: 'BookOpen',
    color: '#F59E0B',
    category: 'upsc',
    isDefault: true,
  },
  {
    id: 'default-finance',
    name: 'Financial Mastery',
    description: 'Take control of your money — budgeting, investing, and wealth building.',
    icon: 'DollarSign',
    color: '#06B6D4',
    category: 'finance',
    isDefault: true,
  },
];
