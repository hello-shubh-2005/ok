import geminiService from '../services/geminiService.js';
import { formatResponse, asyncHandler } from '../utils/helpers.js';

export const explainQuestion = asyncHandler(async (req, res) => {
  const { question, correctAnswer, explanation } = req.body;

  const explanation_detail = await geminiService.explainAptitudeQuestion(
    question,
    correctAnswer,
    explanation
  );

  res.status(200).json(
    formatResponse(
      true,
      'Question explanation generated',
      explanation_detail,
      200
    )
  );
});

export const generateSimilarQuestions = asyncHandler(async (req, res) => {
  const { category, topic, difficulty } = req.body;

  const prompt = `Generate 3 similar aptitude questions for:
Category: ${category}
Topic: ${topic}
Difficulty: ${difficulty}

Format as JSON array with question, options, answer, explanation.`;

  // Call gemini to generate questions
  // Implementation similar to interview questions

  res.status(200).json(
    formatResponse(true, 'Similar questions generated', [], 200)
  );
});

export default {
  explainQuestion,
  generateSimilarQuestions,
};