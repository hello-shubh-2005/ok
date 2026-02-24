export const aptitudeQuestions = {
  quantitative: {
    'number-system': {
      id: 'number-system',
      name: 'Number System',
      description: 'Foundation of mathematics covering different types of numbers',
      introduction: 'Number system is the foundation of all mathematical concepts. It includes natural numbers, whole numbers, integers, rational numbers, and irrational numbers.',
      importance: 'Questions from number system are frequently asked in all placement drives. Understanding divisibility rules and number properties is essential.',
      formulas: [
        'HCF × LCM = Product of two numbers',
        'Number of factors of N = (a+1)(b+1)(c+1) where N = p^a × q^b × r^c',
        'Sum of first n natural numbers = n(n+1)/2',
        'Sum of first n odd numbers = n²',
        'Sum of first n even numbers = n(n+1)',
      ],
      shortcuts: [
        'For divisibility by 9: Sum of digits should be divisible by 9',
        'For divisibility by 11: Alternate sum of digits should be divisible by 11',
        'Unit digit pattern repeats every 4 powers',
        'Perfect squares end only in 0,1,4,5,6,9',
      ],
      commonMistakes: [
        'Confusing HCF and LCM',
        'Forgetting that 1 is neither prime nor composite',
        'Not applying divisibility rules correctly',
      ],
      questions: [
        {
          id: 1,
          question: 'What is the HCF of 12 and 18?',
          options: {
            A: '2',
            B: '3',
            C: '6',
            D: '9',
          },
          correctAnswer: 'C',
          explanation: 'HCF (Highest Common Factor) of 12 and 18 is 6. Factors of 12: 1,2,3,4,6,12. Factors of 18: 1,2,3,6,9,18. Common factors: 1,2,3,6. Highest is 6.',
          difficulty: 'Easy',
        },
        {
          id: 2,
          question: 'Find the LCM of 4 and 6',
          options: {
            A: '8',
            B: '12',
            C: '24',
            D: '20',
          },
          correctAnswer: 'B',
          explanation: 'LCM (Least Common Multiple) of 4 and 6 is 12. Multiples of 4: 4,8,12,16,20. Multiples of 6: 6,12,18,24. Common: 12. Least common: 12.',
          difficulty: 'Easy',
        },
        {
          id: 3,
          question: 'How many factors does 36 have?',
          options: {
            A: '6',
            B: '8',
            C: '9',
            D: '12',
          },
          correctAnswer: 'C',
          explanation: '36 = 2² × 3². Number of factors = (2+1)(2+1) = 3×3 = 9. Factors: 1,2,3,4,6,9,12,18,36.',
          difficulty: 'Medium',
        },
      ],
    },
    'percentages': {
      id: 'percentages',
      name: 'Percentages',
      description: 'Understanding percentages, percentage change, and percentage applications',
      introduction: 'Percentage is a way of expressing a number as a fraction of 100.',
      importance: 'Percentages appear in profit/loss, discount, and other business calculations.',
      formulas: [
        'Percentage = (Part/Whole) × 100',
        'Percentage increase = ((New - Old) / Old) × 100',
        'Percentage decrease = ((Old - New) / Old) × 100',
      ],
      shortcuts: [
        'Increase of x% then decrease of x% ≠ No change',
        'x% of y = y% of x',
      ],
      commonMistakes: [
        'Confusing percentage increase with absolute increase',
        'Wrong order of operations',
      ],
      questions: [
        {
          id: 1,
          question: 'What is 15% of 200?',
          options: {
            A: '15',
            B: '20',
            C: '25',
            D: '30',
          },
          correctAnswer: 'D',
          explanation: '15% of 200 = (15/100) × 200 = 0.15 × 200 = 30',
          difficulty: 'Easy',
        },
      ],
    },
  },
  verbal: {
    'reading-comprehension': {
      id: 'reading-comprehension',
      name: 'Reading Comprehension',
      description: 'Understanding passages and answering questions',
      introduction: 'Reading comprehension tests your ability to understand written material.',
      importance: 'Essential for banking and government exams.',
      formulas: [],
      shortcuts: [],
      commonMistakes: [
        'Reading the passage only once',
        'Not focusing on key phrases',
      ],
      questions: [
        {
          id: 1,
          question: 'What is the main idea of this passage?',
          options: {
            A: 'Technology is beneficial',
            B: 'Technology should be avoided',
            C: 'Technology requires careful use',
            D: 'Technology is not important',
          },
          correctAnswer: 'C',
          explanation: 'Based on the passage, technology requires careful and thoughtful use.',
          difficulty: 'Medium',
        },
      ],
    },
  },
  logical: {
    'series-and-sequences': {
      id: 'series-and-sequences',
      name: 'Series and Sequences',
      description: 'Understanding patterns and sequences',
      introduction: 'Sequences are ordered lists of numbers following a pattern.',
      importance: 'Common in all competitive exams.',
      formulas: [
        'Arithmetic progression: a_n = a_1 + (n-1)d',
        'Geometric progression: a_n = a_1 × r^(n-1)',
      ],
      shortcuts: [
        'Look for the difference between consecutive terms',
        'Check if it\'s arithmetic or geometric',
      ],
      commonMistakes: [
        'Missing the pattern',
        'Wrong calculation of common difference',
      ],
      questions: [
        {
          id: 1,
          question: 'What is the next number in the sequence: 2, 4, 8, 16, ?',
          options: {
            A: '24',
            B: '32',
            C: '48',
            D: '64',
          },
          correctAnswer: 'B',
          explanation: 'Each number is multiplied by 2. 16 × 2 = 32. This is a geometric sequence with ratio 2.',
          difficulty: 'Easy',
        },
      ],
    },
  },
};

export default aptitudeQuestions;