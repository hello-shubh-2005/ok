export const aptitudePrompts = {
  // Question explanation prompt
  explainQuestionPrompt: (question, answer) => `Explain this aptitude question:
Q: ${question}
A: ${answer}

Provide:
1. Core concept being tested
2. Step-by-step solution
3. Relevant formulas
4. Quick shortcuts
5. Common mistakes
6. Similar practice problems`,

  // Difficulty assessment prompt
  assessDifficultyPrompt: (score, totalQuestions, category) => `Assess difficulty level:
Score: ${score}/${totalQuestions}
Category: ${category}

Recommend:
- Current level difficulty
- Topics to focus on
- Next level suggestions
- Time needed for mastery`,

  // Progress analysis prompt
  progressAnalysisPrompt: (userScores, categories) => `Analyze aptitude progress:
Scores: ${JSON.stringify(userScores)}
Categories: ${categories.join(', ')}

Provide:
1. Strong areas
2. Weak areas
3. Improvement suggestions
4. Study plan recommendations
5. Estimated time to proficiency`,
};

export default aptitudePrompts;