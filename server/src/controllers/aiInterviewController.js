import geminiService from '../services/geminiService.js';
import Interview from '../models/Interview.js';
import { formatResponse, asyncHandler } from '../utils/helpers.js';
import { NotFoundError } from '../utils/errors.js';

export const generateInterviewQuestions = asyncHandler(async (req, res) => {
  const { company, position, interviewType, difficulty, count } = req.body;

  const questions = await geminiService.generateInterviewQuestions({
    company,
    position,
    interviewType,
    difficulty,
    count,
  });

  res.status(200).json(
    formatResponse(true, 'Questions generated successfully', questions, 200)
  );
});

export const analyzeInterview = asyncHandler(async (req, res) => {
  const { interviewId } = req.params;
  const { transcription, duration } = req.body;
  const userId = req.userId;

  const interview = await Interview.findOne({
    _id: interviewId,
    user: userId,
  });

  if (!interview) {
    throw new NotFoundError('Interview not found');
  }

  // Generate feedback
  const feedback = await geminiService.analyzeInterviewPerformance({
    transcription,
    durationSeconds: duration,
    interviewType: interview.interviewType,
    questionsCount: interview.questions.length,
  });

  // Generate scores
  const scores = await geminiService.generateScores({
    transcription,
    questionsAnswered: interview.questions.length,
  });

  // Update interview with analysis
  interview.feedback = feedback;
  interview.score = scores;
  interview.transcription = transcription;
  interview.duration = duration;
  interview.status = 'completed';
  interview.completedAt = new Date();

  await interview.save();

  res.status(200).json(
    formatResponse(
      true,
      'Interview analyzed successfully',
      {
        feedback,
        scores,
        interview,
      },
      200
    )
  );
});

export default {
  generateInterviewQuestions,
  analyzeInterview,
};