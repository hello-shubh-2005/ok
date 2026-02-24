import { predictInterviewSuccess } from './aiService.js';
import Interview from '../models/Interview.js';
import Aptitude from '../models/Aptitude.js';
import Game from '../models/Game.js';
import Resume from '../models/Resume.js';

export const generateFuturePrediction = async (userId) => {
  try {
    // Get user data
    const interviews = await Interview.find({ user: userId });
    const aptitudeScores = await Aptitude.find({ user: userId });
    const gameScores = await Game.find({ user: userId });
    const resumes = await Resume.find({ user: userId });

    // Calculate metrics
    const avgInterviewScore =
      interviews.length > 0
        ? Math.round(
            interviews.reduce((sum, i) => sum + (i.score?.overall || 0), 0) /
              interviews.length
          )
        : 0;

    const avgAptitudeScore =
      aptitudeScores.length > 0
        ? Math.round(
            aptitudeScores.reduce((sum, a) => sum + a.score, 0) /
              aptitudeScores.length
          )
        : 0;

    const improvementRate =
      interviews.length > 1
        ? Math.round(
            ((interviews[interviews.length - 1].score?.overall -
              interviews[0].score?.overall) /
              interviews[0].score?.overall) *
              100
          )
        : 0;

    // Create profile for AI prediction
    const userProfile = {
      interviewsCompleted: interviews.length,
      averageInterviewScore: avgInterviewScore,
      averageAptitudeScore: avgAptitudeScore,
      gamesCompleted: gameScores.length,
      improvementRate,
      resumes: resumes.length,
      practiceHours: Math.round(
        interviews.reduce((sum, i) => sum + (i.duration || 0), 0) / 3600
      ),
    };

    // Get AI prediction
    const prediction = await predictInterviewSuccess(userProfile);

    return {
      userProfile,
      prediction,
      generatedAt: new Date(),
    };
  } catch (error) {
    throw new Error(`Failed to generate prediction: ${error.message}`);
  }
};

export const projectGrowth = (currentScore, improvementRate, months = 3) => {
  // Linear growth projection
  const monthlyImprovement = improvementRate / 12;
  const projectedScore = Math.min(
    100,
    currentScore + monthlyImprovement * months
  );

  return {
    current: currentScore,
    projected: Math.round(projectedScore),
    improvement: Math.round(projectedScore - currentScore),
    months,
  };
};

export const identifyStrengthsAndWeaknesses = (userData) => {
  const strengths = [];
  const weaknesses = [];

  if (userData.interviewScore > 75) {
    strengths.push('Strong Interview Performance');
  } else {
    weaknesses.push('Improve Interview Skills');
  }

  if (userData.aptitudeScore > 70) {
    strengths.push('Solid Aptitude Foundation');
  } else {
    weaknesses.push('Strengthen Aptitude Skills');
  }

  if (userData.gamesCompleted > 3) {
    strengths.push('Consistent Practice Habits');
  }

  return { strengths, weaknesses };
};

export default {
  generateFuturePrediction,
  projectGrowth,
  identifyStrengthsAndWeaknesses,
};