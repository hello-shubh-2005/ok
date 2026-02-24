export const gamesData = {
  'fix-the-answer': {
    id: 'fix-the-answer',
    name: 'Fix the Bad Answer',
    subtitle: 'Correction Challenge',
    description: 'Transform weak answers into professional ones',
    icon: 'PenTool',
    color: '#ef4444',
    estimatedTime: '15 mins',
    skillCategory: 'communication',
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minScore: 70,
    questions: [
      {
        id: 1,
        question: 'Tell me about yourself',
        badAnswer: "I don't know much about it, honestly.",
        idealAnswer:
          "I'm a passionate software engineer with 2 years of experience in full-stack development. I've worked on multiple projects using React and Node.js, specializing in creating scalable web applications. I'm always eager to learn new technologies and contribute to innovative solutions.",
        keywords: ['passionate', 'experience', 'projects', 'technologies'],
        hints: [
          'Start with who you are professionally',
          'Mention your key skills and experience',
          'Show enthusiasm for learning',
          'Connect to the role you are applying for',
        ],
        difficulty: 'beginner',
      },
      {
        id: 2,
        question: 'What are your weaknesses?',
        badAnswer: 'I struggle with presentations and public speaking.',
        idealAnswer:
          "I used to struggle with public speaking, but I've been actively working on this skill. I joined Toastmasters, practiced regularly, and have now successfully led 5 team presentations. This experience has significantly improved my confidence and communication skills.",
        keywords: ['improvement', 'action', 'result', 'growth'],
        hints: [
          'Choose a real but growth-oriented weakness',
          'Show concrete steps taken to improve',
          'Emphasize positive outcomes',
          'Frame it as a learning opportunity',
        ],
        difficulty: 'intermediate',
      },
      {
        id: 3,
        question: 'Describe a challenging project you led',
        badAnswer: 'It was hard, but we managed to finish it somehow.',
        idealAnswer:
          "I led a project to migrate our legacy database to MongoDB under a tight 2-month deadline. We faced challenges with data consistency and team coordination. I implemented a phased migration strategy, conducted knowledge-sharing sessions, and established daily standups. As a result, we completed the migration 1 week ahead of schedule with 99.9% data accuracy.",
        keywords: ['challenge', 'solution', 'leadership', 'result', 'metric'],
        hints: [
          'Use the STAR method (Situation, Task, Action, Result)',
          'Include specific metrics and numbers',
          'Highlight your leadership role',
          'Show the impact of your decisions',
        ],
        difficulty: 'advanced',
      },
    ],
    scoringRubric: {
      accuracy: 30,
      completeness: 30,
      professionalism: 25,
      relevance: 15,
    },
  },

  'keyword-hunt': {
    id: 'keyword-hunt',
    name: 'Keyword Hunt',
    subtitle: 'Fast Technical Recall',
    description: 'Quickly identify technical keywords and concepts',
    icon: 'Search',
    color: '#3b82f6',
    estimatedTime: '5 mins',
    skillCategory: 'technical',
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minScore: 80,
    questions: [
      {
        id: 1,
        passage:
          'AJAX allows developers to create asynchronous, interactive web applications using XMLHttpRequest. This technique enables seamless data exchange without full page reloads.',
        keywords: ['AJAX', 'asynchronous', 'XMLHttpRequest', 'interactive', 'data exchange'],
        userKeywords: [],
        difficulty: 'beginner',
        timeLimit: 60,
      },
      {
        id: 2,
        passage:
          'RESTful APIs use HTTP methods (GET, POST, PUT, DELETE) for CRUD operations. They follow the REST architectural style with stateless communication and resource-based endpoints.',
        keywords: ['REST', 'HTTP methods', 'CRUD', 'stateless', 'endpoints'],
        userKeywords: [],
        difficulty: 'intermediate',
        timeLimit: 45,
      },
      {
        id: 3,
        passage:
          'Microservices architecture decomposes monolithic applications into loosely coupled, independently deployable services. Each service owns its database and communicates via APIs or message brokers.',
        keywords: [
          'microservices',
          'loosely coupled',
          'independently deployable',
          'database',
          'APIs',
        ],
        userKeywords: [],
        difficulty: 'advanced',
        timeLimit: 30,
      },
    ],
  },

  'answer-builder': {
    id: 'answer-builder',
    name: 'Answer Builder',
    subtitle: 'Sentence Construction',
    description: 'Arrange blocks to create perfect STAR method answers',
    icon: 'Layers',
    color: '#8b5cf6',
    estimatedTime: '12 mins',
    skillCategory: 'communication',
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minScore: 75,
    questions: [
      {
        id: 1,
        interviewQuestion: 'Describe a challenging project you worked on.',
        blocks: [
          'The project had a tight two-week deadline with a distributed team.',
          'I took leadership and organized daily standups.',
          'I led a team of four developers',
          'As a result, we delivered on time with zero critical bugs.',
          'I learned the importance of agile methodologies and clear communication.',
        ],
        correctOrder: [1, 2, 0, 3, 4],
        section: 'Situation',
        difficulty: 'beginner',
      },
      {
        id: 2,
        interviewQuestion: 'Tell me about a time you handled conflict with a colleague.',
        blocks: [
          'We had a disagreement about the technical approach to the problem.',
          'Instead of escalating, I scheduled a one-on-one meeting.',
          'I listened to their perspective and shared mine with data.',
          'We found a compromise solution that combined both approaches.',
          'The project was delivered successfully with improved team dynamics.',
        ],
        correctOrder: [0, 1, 2, 3, 4],
        section: 'Behavioral',
        difficulty: 'advanced',
      },
    ],
  },

  'rephrase-me': {
    id: 'rephrase-me',
    name: 'Rephrase Me',
    subtitle: 'Vocabulary Builder',
    description: 'Transform basic statements into professional language',
    icon: 'Edit',
    color: '#10b981',
    estimatedTime: '10 mins',
    skillCategory: 'communication',
    difficulty: ['beginner', 'intermediate'],
    minScore: 70,
    questions: [
      {
        id: 1,
        original: 'I worked on some projects.',
        idealRewrite:
          'I successfully planned and executed multiple technical projects, taking full responsibility for research, development, and delivery while collaborating with cross-functional teams to achieve project objectives.',
        keyImprovements: [
          'Added specific details and metrics',
          'Used powerful action verbs (executed, planned)',
          'Showed responsibility and collaboration',
          'Demonstrated impact and outcomes',
        ],
        difficulty: 'beginner',
      },
      {
        id: 2,
        original: "I'm good at problem solving.",
        idealRewrite:
          "I demonstrate strong analytical and problem-solving capabilities by breaking down complex technical challenges into manageable components, implementing efficient solutions, and consistently delivering results that exceed expectations.",
        keyImprovements: [
          'Replaced generic "good at" with specific examples',
          'Added concrete processes and methodologies',
          'Included measurable outcomes',
          'Used professional vocabulary',
        ],
        difficulty: 'intermediate',
      },
    ],
  },

  'truth-or-bluff': {
    id: 'truth-or-bluff',
    name: 'Truth or Bluff',
    subtitle: 'Fact Verification',
    description: 'Identify correct and incorrect interview statements',
    icon: 'CheckCircle',
    color: '#059669',
    estimatedTime: '8 mins',
    skillCategory: 'technical',
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minScore: 85,
    questions: [
      {
        id: 1,
        statement: 'Arriving 5-10 minutes early to an interview shows professionalism.',
        answer: true,
        explanation:
          'Being slightly early demonstrates respect for the interviewer\'s time, shows good planning, and gives you time to compose yourself before the interview starts.',
        difficulty: 'beginner',
      },
      {
        id: 2,
        statement:
          'You should share your salary expectations immediately when asked how much you want to earn.',
        answer: false,
        explanation:
          'It\'s better to research the market rate, understand the role fully, and then provide a reasonable range. You can also ask what the company has budgeted for the position.',
        difficulty: 'intermediate',
      },
      {
        id: 3,
        statement:
          'Microservices architecture always provides better performance than monolithic architecture.',
        answer: false,
        explanation:
          'While microservices offer scalability benefits, they introduce network latency and complexity. The best architecture depends on specific requirements, team size, and project scale.',
        difficulty: 'advanced',
      },
    ],
  },
};

export default gamesData;