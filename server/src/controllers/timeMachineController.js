import { formatResponse, asyncHandler } from '../utils/helpers.js';
import {
  generateFuturePrediction,
  projectGrowth,
  identifyStrengthsAndWeaknesses,
} from '../services/timeMachineService.js';
import TimeMachinePrediction from '../models/TimeMachinePrediction.js';

export const generatePrediction = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { timeframe = 90 } = req.body;

  // Generate prediction
  const prediction = await generateFuturePrediction(userId);

  // Project growth
  const growthProjection = projectGrowth(
    prediction.userProfile.averageInterviewScore,
    prediction.userProfile.improvementRate,
    Math.round(timeframe / 30)
  );

  // Identify strengths/weaknesses
  const { strengths, weaknesses } = identifyStrengthsAndWeaknesses(
    prediction.userProfile
  );

  // Save prediction
  const savedPrediction = new TimeMachinePrediction({
    user: userId,
    userProfile: prediction.userProfile,
    aiPrediction: prediction.prediction,
    growthProjection,
    strengths,
    weaknesses,
    timeframe,
  });

  await savedPrediction.save();

  res.status(201).json(
    formatResponse(
      true,
      'Future prediction generated',
      {
        prediction: savedPrediction,
        recommendations: generateRecommendations(
          prediction.userProfile,
          weaknesses
        ),
      },
      201
    )
  );
});

export const getLatestPrediction = asyncHandler(async (req, res) => {
  const userId = req.userId;

  const prediction = await TimeMachinePrediction.findOne({
    user: userId,
  }).sort({ createdAt: -1 });

  if (!prediction) {
    return res.status(404).json(
      formatResponse(false, 'No prediction found', null, 404)
    );
  }

  res.status(200).json(
    formatResponse(true, 'Prediction retrieved', prediction, 200)
  );
});

export const getPredictionHistory = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { limit = 10 } = req.query;

  const predictions = await TimeMachinePrediction.find({ user: userId })
    .sort({ createdAt: -1 })
    .limit(parseInt(limit));

  res.status(200).json(
    formatResponse(true, 'Prediction history retrieved', predictions, 200)
  );
});

function generateRecommendations(userProfile, weaknesses) {
  const recommendations = [];

  if (weaknesses.includes('Improve Interview Skills')) {
    recommendations.push('Take at least 3 mock interviews this week');
    recommendations.push('Focus on communication and confidence');
  }

  if (weaknesses.includes('Strengthen Aptitude Skills')) {
    recommendations.push('Practice 10 aptitude questions daily');
    recommendations.push('Focus on weak topics identified');
  }

  if (userProfile.gamesCompleted < 3) {
    recommendations.push('Complete at least 2 games to improve skills');
  }

  recommendations.push(
    `You need to improve by ${Math.max(0, 80 - userProfile.averageInterviewScore)}% to reach 80% score`
  );

  return recommendations;
}

export default {
  generatePrediction,
  getLatestPrediction,
  getPredictionHistory,
};