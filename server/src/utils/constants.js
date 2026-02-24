export const INTERVIEW_TYPES = {
  TECHNICAL: 'technical',
  BEHAVIORAL: 'behavioral',
  HR: 'hr',
  GENERAL: 'general',
};

export const INTERVIEW_STATUS = {
  SCHEDULED: 'scheduled',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const DIFFICULTY_LEVELS = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard',
};

export const APTITUDE_CATEGORIES = {
  QUANTITATIVE: 'quantitative',
  VERBAL: 'verbal',
  LOGICAL: 'logical',
};

export const COMPANIES = [
  'Accenture',
  'TCS',
  'Infosys',
  'Cognizant',
  'Wipro',
  'CapGemini',
];

export const SCORE_WEIGHTS = {
  TECHNICAL: 0.35,
  COMMUNICATION: 0.30,
  CONFIDENCE: 0.20,
  PROBLEM_SOLVING: 0.15,
};

export const PAGINATION_LIMIT = 10;

export default {
  INTERVIEW_TYPES,
  INTERVIEW_STATUS,
  DIFFICULTY_LEVELS,
  APTITUDE_CATEGORIES,
  COMPANIES,
  SCORE_WEIGHTS,
  PAGINATION_LIMIT,
};