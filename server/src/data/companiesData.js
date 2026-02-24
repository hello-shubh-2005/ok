export const companiesData = {
  accenture: {
    id: 'accenture',
    name: 'Accenture',
    logo: 'https://example.com/accenture-logo.png',
    description: 'Global IT consulting and services company',
    focus: 'Aptitude + Coding',
    difficulty: 'Easy',
    prepTime: '5-6 days',
    averagePackage: '3.5 LPA',
    
    interviewRounds: [
      {
        name: 'Aptitude Test',
        duration: '60 minutes',
        topics: ['Quantitative', 'Logical', 'Verbal'],
        cutoff: '60%',
      },
      {
        name: 'Coding Test',
        duration: '45-60 minutes',
        topics: ['Data Structures', 'Algorithms', 'Basic Problem Solving'],
        problems: 2-3,
      },
      {
        name: 'Technical Interview',
        duration: '30-45 minutes',
        topics: ['Project Discussion', 'Technical Concepts', 'Problem Solving'],
      },
      {
        name: 'HR Interview',
        duration: '20-30 minutes',
        topics: ['Culture Fit', 'Soft Skills', 'Salary Discussion'],
      },
    ],
    
    tips: [
      'Focus on speed in aptitude',
      'Practice basic DSA problems',
      'Be prepared to discuss your projects',
      'Emphasize team collaboration',
    ],
    
    previousYearQuestions: [
      {
        type: 'aptitude',
        question: 'What is 15% of 200?',
      },
      {
        type: 'coding',
        question: 'Reverse a linked list',
      },
    ],
  },
  tcs: {
    id: 'tcs',
    name: 'TCS',
    logo: 'https://example.com/tcs-logo.png',
    description: 'Largest IT company in India',
    focus: 'Aptitude + Verbal',
    difficulty: 'Hard',
    prepTime: '6-8 days',
    averagePackage: '3.0 LPA',
    
    interviewRounds: [
      {
        name: 'National Qualifier Test (NQT)',
        duration: '90 minutes',
        sections: [
          {
            name: 'Foundation',
            duration: '85 minutes',
            sections: [
              'Numerical Ability (26 Q)',
              'Verbal Ability (24 Q)',
              'Reasoning Ability (30 Q)',
            ],
          },
          {
            name: 'Advanced (Digital)',
            duration: 'Separate',
            topics: ['Advanced Quantitative', 'Advanced Reasoning'],
          },
        ],
      },
      {
        name: 'Technical Interview',
        duration: '30-45 minutes',
        topics: ['SQL', 'DBMS', 'Operating Systems', 'Data Structures'],
      },
      {
        name: 'Managerial Round',
        duration: '20-30 minutes',
        topics: ['Problem Solving', 'Decision Making', 'Leadership'],
      },
      {
        name: 'HR Round',
        duration: '15-20 minutes',
        topics: ['Background Check', 'Soft Skills', 'Relocation'],
      },
    ],
    
    tips: [
      'Time management is crucial in NQT',
      'Practice verbal ability extensively',
      'Study database concepts thoroughly',
      'Focus on SQL queries',
    ],
    
    previousYearQuestions: [
      {
        type: 'aptitude',
        question: 'A man buys a house for Rs. 5 lakhs and sells it for Rs. 6 lakhs. What is his profit percentage?',
      },
      {
        type: 'technical',
        question: 'Explain ACID properties in databases',
      },
    ],
  },
  infosys: {
    id: 'infosys',
    name: 'Infosys',
    logo: 'https://example.com/infosys-logo.png',
    description: 'Second largest IT services company',
    focus: 'Aptitude + Verbal',
    difficulty: 'Medium',
    prepTime: '5-7 days',
    averagePackage: '3.2 LPA',
    
    interviewRounds: [
      {
        name: 'Aptitude Test',
        duration: '60 minutes',
        topics: ['Quantitative', 'Reasoning', 'English'],
      },
      {
        name: 'English Communication',
        duration: '30 minutes',
        format: 'Written essay + Spoken communication',
      },
      {
        name: 'Technical Interview',
        duration: '30-45 minutes',
        topics: ['OOP', 'Database Design', 'Web Concepts'],
      },
      {
        name: 'HR Interview',
        duration: '20-30 minutes',
        topics: ['Personal Background', 'Career Goals', 'Soft Skills'],
      },
    ],
    
    tips: [
      'Practice English essay writing',
      'Improve communication skills',
      'Focus on system design concepts',
      'Be prepared for HR-style questions',
    ],
    
    previousYearQuestions: [],
  },
};

export default companiesData;