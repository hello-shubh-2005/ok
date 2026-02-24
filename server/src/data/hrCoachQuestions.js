export const hrCoachQuestions = {
  personal: [
    {
      id: 1,
      question: 'Tell me about yourself',
      category: 'personal',
      difficulty: 'easy',
      idealPoints: [
        'Professional background',
        'Key achievements',
        'Skills relevant to role',
        'Why interested in this company',
      ],
      tipsTips: [
        'Keep it concise (1-2 minutes)',
        'Focus on relevant experience',
        'Show enthusiasm',
        'Connect to the job role',
      ],
      commonMistakes: [
        'Too long or too short',
        'Talking about unrelated experience',
        'Sounding scripted',
      ],
    },
    {
      id: 2,
      question: 'What are your strengths?',
      category: 'personal',
      difficulty: 'medium',
      idealPoints: [
        'Role-relevant strengths',
        'Specific examples',
        'Measurable impact',
        'Growth mindset',
      ],
      tips: [
        'Give concrete examples',
        'Back up with achievements',
        'Show humility',
        'Relate to job requirements',
      ],
      commonMistakes: [
        'Generic strengths',
        'No specific examples',
        'Overconfidence',
      ],
    },
  ],
  strengths_weaknesses: [
    {
      id: 1,
      question: 'What are your weaknesses?',
      category: 'strengths_weaknesses',
      difficulty: 'hard',
      idealPoints: [
        'Real but growth-oriented weakness',
        'Steps taken to improve',
        'Results of improvement efforts',
        'Positive outcome',
      ],
      tips: [
        'Be honest but strategic',
        'Show self-awareness',
        'Demonstrate growth',
        'End on positive note',
      ],
      commonMistakes: [
        'Saying "I have no weaknesses"',
        'Role-critical weaknesses',
        'No improvement examples',
      ],
    },
  ],
  behavioral: [
    {
      id: 1,
      question: 'Describe a challenging situation you handled',
      category: 'behavioral',
      difficulty: 'medium',
      idealPoints: [
        'Clear situation context',
        'Your specific actions',
        'Positive outcome',
        'Lessons learned',
      ],
      tips: [
        'Use STAR method',
        'Focus on your role',
        'Quantify results',
        'Show leadership',
      ],
      commonMistakes: [
        'Blaming others',
        'Unclear outcomes',
        'Too long stories',
      ],
    },
  ],
  policy: [
    {
      id: 1,
      question: 'What is your expected salary?',
      category: 'policy',
      difficulty: 'hard',
      idealPoints: [
        'Research-backed number',
        'Reasonable range',
        'Confidence in answer',
        'Flexibility',
      ],
      tips: [
        'Research market rates',
        'Know your worth',
        'Be confident',
        'Show flexibility',
      ],
      commonMistakes: [
        'Unrealistic expectations',
        'Undervaluing yourself',
        'Being too rigid',
      ],
    },
  ],
  situational: [
    {
      id: 1,
      question: 'How would you handle a conflict with a team member?',
      category: 'situational',
      difficulty: 'medium',
      idealPoints: [
        'Calm approach',
        'Communication focus',
        'Problem-solving',
        'Team harmony',
      ],
      tips: [
        'Show maturity',
        'Focus on resolution',
        'Listen to understand',
        'Find win-win solution',
      ],
      commonMistakes: [
        'Defensive tone',
        'Blaming others',
        'Avoiding confrontation',
      ],
    },
  ],
  company_specific: [
    {
      id: 1,
      question: 'Why do you want to work for our company?',
      category: 'company_specific',
      difficulty: 'medium',
      idealPoints: [
        'Company research',
        'Values alignment',
        'Specific reasons',
        'Growth opportunities',
      ],
      tips: [
        'Do thorough research',
        'Show genuine interest',
        'Connect values',
        'Mention specific projects',
      ],
      commonMistakes: [
        'Generic answers',
        'No research shown',
        'Only salary mention',
      ],
    },
  ],
};

export default hrCoachQuestions;