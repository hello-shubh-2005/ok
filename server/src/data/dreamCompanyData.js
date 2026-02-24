export const dreamCompanyData = {
  accenture: {
    id: 'accenture',
    name: 'Accenture',
    logo: '/logos/accenture.png',
    description: 'Global professional services company',
    website: 'https://www.accenture.com',
    focus: 'Aptitude + Coding',
    difficulty: 'Easy',
    prepTime: '5-6 days',
    sections: [
      {
        name: 'Aptitude Test',
        duration: '60 mins',
        topics: [
          'Quantitative Reasoning',
          'Logical Thinking',
          'Verbal Ability',
        ],
        cutoff: 60,
      },
      {
        name: 'Coding Round',
        duration: '45-60 mins',
        topics: ['DSA', 'Problem Solving'],
        cutoff: 50,
      },
      {
        name: 'Technical Interview',
        duration: '30-45 mins',
        topics: ['Technical Knowledge', 'Project Discussion'],
      },
      {
        name: 'HR Interview',
        duration: '20-30 mins',
        topics: ['Soft Skills', 'Culture Fit'],
      },
    ],
    stats: {
      avgPackage: '3.5 LPA',
      hireRate: '5-8%',
      rounds: 4,
    },
    resources: [
      { title: 'Previous Papers', count: 5 },
      { title: 'Interview Experiences', count: 150 },
      { title: 'Test Series', count: 3 },
    ],
  },
  tcs: {
    id: 'tcs',
    name: 'Tata Consultancy Services',
    logo: '/logos/tcs.png',
    description: 'Largest IT services company in India',
    website: 'https://www.tcs.com',
    focus: 'Aptitude + Verbal',
    difficulty: 'Hard',
    prepTime: '6-8 days',
    sections: [
      {
        name: 'TCS NQT',
        duration: '85 mins',
        topics: [
          'Numerical Ability',
          'Verbal Ability',
          'Reasoning Ability',
        ],
      },
    ],
    stats: {
      avgPackage: '3.2 LPA',
      hireRate: '2-3%',
      rounds: 3,
    },
  },
};

export default dreamCompanyData;