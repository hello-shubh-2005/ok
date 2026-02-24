import geminiService from '../services/geminiService.js';
import User from '../models/User.js';
import Interview from '../models/Interview.js';
import Resume from '../models/Resume.js';
import { formatResponse, asyncHandler } from '../utils/helpers.js';

export const generatePrediction = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { targetRole, timeframe } = req.body;

  // Fetch user data
  const user = await User.findById(userId);
  const interviews = await Interview.find({ user: userId });
  const resumes = await Resume.find({ user: userId });

  // Calculate average scores
  const completedInterviews = interviews.filter((i) => i.status === 'completed');
  const avgScores = {
    technical:
      completedInterviews.length > 0
        ? Math.round(
            completedInterviews.reduce((sum, i) => sum + i.score.technical, 0) /
              completedInterviews.length
          )
        : 0,
    communication:
      completedInterviews.length > 0
        ? Math.round(
            completedInterviews.reduce(
              (sum, i) => sum + i.score.communication,
              0
            ) / completedInterviews.length
          )
        : 0,
  };

  // Get prediction from Gemini
  const prediction = await geminiService.generateTimeMachinePrediction({
    interviewScores: avgScores,
    skills: user.preferences.targetCompanies || [],
    experience: `${completedInterviews.length} interviews completed`,
    targetRole,
    timeframe,
  });

  res.status(200).json(
    formatResponse(true, 'Prediction generated successfully', prediction, 200)
  );
});

export default {
  generatePrediction,
};