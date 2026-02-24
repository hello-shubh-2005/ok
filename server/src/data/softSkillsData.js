export const softSkillsData = {
  communication: {
    id: 'communication',
    name: 'Communication',
    icon: 'MessageCircle',
    color: '#4f46e5',
    description: 'Master clear and effective communication',
    topics: [
      {
        id: 'star-method',
        title: 'STAR Method',
        description: 'Structure your answers clearly',
        content: 'STAR stands for Situation, Task, Action, Result. Use this framework to provide structured and compelling answers.',
      },
      {
        id: 'clarity',
        title: 'Clarity and Conciseness',
        description: 'Get to the point effectively',
        content: 'Avoid rambling. Be clear about what you\'re trying to communicate.',
      },
    ],
    videos: [
      {
        id: 1,
        title: 'STAR Method Explained',
        description: 'Learn how to structure your answers using STAR method',
        duration: '5 minutes',
        url: 'https://example.com/star-method',
      },
    ],
    tips: [
      {
        id: 1,
        type: 'actionable',
        text: 'Practice the STAR method with common questions',
      },
      {
        id: 2,
        type: 'mindset',
        text: 'Believe in what you\'re saying',
      },
    ],
    checklist: [
      { id: 1, task: 'Record yourself answering questions', completed: false },
      { id: 2, task: 'Get feedback from peers', completed: false },
    ],
    quiz: [
      {
        id: 1,
        question: 'What does STAR stand for?',
        options: [
          'Situation, Task, Action, Result',
          'Strategy, Tactic, Action, Result',
          'Strength, Technique, Attitude, Respect',
          'Speaking, Thinking, Acting, Reacting',
        ],
        correctAnswer: 0,
        explanation: 'STAR is Situation, Task, Action, Result - a framework for structured answers.',
      },
    ],
  },
  confidence: {
    id: 'confidence',
    name: 'Confidence',
    icon: 'Award',
    color: '#059669',
    description: 'Build unshakeable confidence',
    topics: [
      {
        id: 'power-posing',
        title: 'Power Posing',
        description: 'Use body language to boost confidence',
        content: 'Standing in a powerful pose for 2 minutes can increase confidence.',
      },
      {
        id: 'mindset',
        title: 'Growth Mindset',
        description: 'Believe you can improve',
        content: 'Embrace challenges as opportunities to learn and grow.',
      },
    ],
    videos: [],
    tips: [
      {
        id: 1,
        type: 'actionable',
        text: 'Practice power posing before interviews',
      },
      {
        id: 2,
        type: 'mindset',
        text: 'Focus on your strengths, not weaknesses',
      },
    ],
    checklist: [],
    quiz: [],
  },
  'body-language': {
    id: 'body-language',
    name: 'Body Language',
    icon: 'Eye',
    color: '#f59e0b',
    description: 'Master non-verbal communication',
    topics: [
      {
        id: 'posture',
        title: 'Posture',
        description: 'Sit with good posture',
        content: 'Keep your back straight, shoulders relaxed, and maintain an open posture.',
      },
      {
        id: 'eye-contact',
        title: 'Eye Contact',
        description: 'Connect with your interviewer',
        content: 'Maintain 60-70% eye contact during the interview.',
      },
    ],
    videos: [],
    tips: [],
    checklist: [],
    quiz: [],
  },
};

export default softSkillsData;