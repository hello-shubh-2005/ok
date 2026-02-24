import Interview from '../models/Interview.js';
import Aptitude from '../models/Aptitude.js';
import Game from '../models/Game.js';
import Resume from '../models/Resume.js';
import SoftSkill from '../models/SoftSkill.js';
import User from '../models/User.js';
import { formatResponse, asyncHandler } from '../utils/helpers.js';

export const getDashboardStats = asyncHandler(async (req, res) => {
  const userId = req.userId;

  // Get all user data in parallel
  const [
    user,
    interviews,
    aptitudeAttempts,
    gamesPlayed,
    resumes,
    softSkills,
  ] = await Promise.all([
    User.findById(userId),
    Interview.find({ user: userId }),
    Aptitude.find({ user: userId }),
    Game.find({ user: userId }),
    Resume.find({ user: userId }),
    SoftSkill.find({ user: userId }),
  ]);

  const completedInterviews = interviews.filter((i) => i.status === 'completed');

  const stats = {
    // Interview Stats
    totalInterviews: interviews.length,
    completedInterviews: completedInterviews.length,
    averageInterviewScore:
      completedInterviews.length > 0
        ? Math.round(
            completedInterviews.reduce((sum, i) => sum + i.score.overall, 0) /
              completedInterviews.length
          )
        : 0,
    lastInterviewScore:
      completedInterviews.length > 0
        ? completedInterviews[0].score.overall
        : 0,

    // Aptitude Stats
    aptitudeAttempts: aptitudeAttempts.length,
    averageAptitudeScore:
      aptitudeAttempts.length > 0
        ? Math.round(
            aptitudeAttempts.reduce((sum, a) => sum + a.score, 0) /
              aptitudeAttempts.length
          )
        : 0,
    bestAptitudeScore:
      aptitudeAttempts.length > 0
        ? Math.max(...aptitudeAttempts.map((a) => a.score))
        : 0,

    // Games Stats
    gamesPlayed: gamesPlayed.length,
    gamesCompleted: gamesPlayed.filter((g) => g.passed).length,
    gameCompletionRate:
      gamesPlayed.length > 0
        ? Math.round(
            (gamesPlayed.filter((g) => g.passed).length / gamesPlayed.length) * 100
          )
        : 0,

    // Soft Skills Stats
    softSkillsAttempted: [...new Set(softSkills.map((s) => s.skillId))].length,
    skillsCount: user?.preferences?.targetCompanies?.length || 0,

    // Resume Stats
    totalResumes: resumes.length,
    atsScoreAverage:
      resumes.filter((r) => r.analysis?.atsScore).length > 0
        ? Math.round(
            resumes
              .filter((r) => r.analysis?.atsScore)
              .reduce((sum, r) => sum + r.analysis.atsScore, 0) /
              resumes.filter((r) => r.analysis?.atsScore).length
          )
        : 0,

    // Profile Stats
    profileCompletion: user?.profileCompletion || 0,
    practiceHours: Math.round(
      completedInterviews.reduce((sum, i) => sum + (i.duration || 0), 0) / 3600
    ),
  };

  res.status(200).json(
    formatResponse(true, 'Dashboard stats retrieved', stats, 200)
  );
});

export const getDetailedAnalytics = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { timeRange = 30 } = req.query; // days

  const date = new Date();
  date.setDate(date.getDate() - parseInt(timeRange));

  const [interviews, aptitude, games] = await Promise.all([
    Interview.find({
      user: userId,
      completedAt: { $gte: date },
    }).sort({ completedAt: 1 }),
    Aptitude.find({
      user: userId,
      createdAt: { $gte: date },
    }).sort({ createdAt: 1 }),
    Game.find({
      user: userId,
      completedAt: { $gte: date },
    }).sort({ completedAt: 1 }),
  ]);

  const analytics = {
    timeRange: `${timeRange} days`,
    interviewAnalytics: {
      total: interviews.length,
      completed: interviews.filter((i) => i.status === 'completed').length,
      scoreProgress: interviews.map((i) => ({
        date: i.completedAt,
        score: i.score.overall,
      })),
      categoryProgress: {
        technical:
          interviews.filter((i) => i.status === 'completed').length > 0
            ? Math.round(
                interviews
                  .filter((i) => i.status === 'completed')
                  .reduce((sum, i) => sum + i.score.technical, 0) /
                  interviews.filter((i) => i.status === 'completed').length
              )
            : 0,
        communication:
          interviews.filter((i) => i.status === 'completed').length > 0
            ? Math.round(
                interviews
                  .filter((i) => i.status === 'completed')
                  .reduce((sum, i) => sum + i.score.communication, 0) /
                  interviews.filter((i) => i.status === 'completed').length
              )
            : 0,
        confidence:
          interviews.filter((i) => i.status === 'completed').length > 0
            ? Math.round(
                interviews
                  .filter((i) => i.status === 'completed')
                  .reduce((sum, i) => sum + i.score.confidence, 0) /
                  interviews.filter((i) => i.status === 'completed').length
              )
            : 0,
      },
    },
    aptitudeAnalytics: {
      total: aptitude.length,
      averageScore:
        aptitude.length > 0
          ? Math.round(
              aptitude.reduce((sum, a) => sum + a.score, 0) / aptitude.length
            )
          : 0,
      topicsAttempted: [...new Set(aptitude.map((a) => a.topic))].length,
      categoryBreakdown: {},
    },
    gameAnalytics: {
      total: games.length,
      completed: games.filter((g) => g.passed).length,
      averageScore:
        games.length > 0
          ? Math.round(games.reduce((sum, g) => sum + g.score, 0) / games.length)
          : 0,
    },
  };

  // Category breakdown for aptitude
  aptitude.forEach((record) => {
    if (!analytics.aptitudeAnalytics.categoryBreakdown[record.category]) {
      analytics.aptitudeAnalytics.categoryBreakdown[record.category] = {
        attempts: 0,
        averageScore: 0,
        scores: [],
      };
    }

    const cat = analytics.aptitudeAnalytics.categoryBreakdown[record.category];
    cat.attempts++;
    cat.scores.push(record.score);
    cat.averageScore = Math.round(
      cat.scores.reduce((a, b) => a + b, 0) / cat.attempts
    );
  });

  res.status(200).json(
    formatResponse(true, 'Detailed analytics retrieved', analytics, 200)
  );
});

export const getProgressReport = asyncHandler(async (req, res) => {
  const userId = req.userId;

  const [user, interviews, aptitude, games, resumes] = await Promise.all([
    User.findById(userId),
    Interview.find({ user: userId, status: 'completed' }),
    Aptitude.find({ user: userId }),
    Game.find({ user: userId, passed: true }),
    Resume.find({ user: userId }),
  ]);

  const report = {
    userInfo: {
      name: user?.name,
      email: user?.email,
      profileCompletion: user?.profileCompletion,
      targetRole: user?.preferences?.targetRole,
    },
    achievements: {
      interviewsCompleted: interviews.length,
      aptitudeTopicsMastered: aptitude.filter((a) => a.score >= 80).length,
      gamesCompleted: games.length,
      resumesCreated: resumes.length,
    },
    progress: {
      overallScore:
        interviews.length > 0
          ? Math.round(
              interviews.reduce((sum, i) => sum + i.score.overall, 0) /
                interviews.length
            )
          : 0,
      practiceHours: Math.round(
        interviews.reduce((sum, i) => sum + (i.duration || 0), 0) / 3600
      ),
      improvementRate:
        interviews.length > 1
          ? Math.round(
              ((interviews[interviews.length - 1].score.overall -
                interviews[0].score.overall) /
                interviews[0].score.overall) *
                100
            )
          : 0,
    },
    strongAreas: [
      'Communication',
      'Problem Solving',
      'Technical Knowledge',
    ].filter(
      (area) =>
        interviews.filter((i) => i.score.communication >= 75).length > 0 ||
        interviews.filter((i) => i.score.problemSolving >= 75).length > 0 ||
        interviews.filter((i) => i.score.technical >= 75).length > 0
    ),
    improvementAreas: [
      'Confidence',
      'Depth of Technical Knowledge',
    ],
    recommendations: [
      'Continue practicing mock interviews',
      'Focus on improving technical depth',
      'Work on building confidence in public speaking',
    ],
  };

  res.status(200).json(
    formatResponse(true, 'Progress report generated', report, 200)
  );
});

export const getWeeklyReport = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const date = new Date();
  date.setDate(date.getDate() - 7);

  const [interviews, aptitude, games] = await Promise.all([
    Interview.find({
      user: userId,
      completedAt: { $gte: date },
    }),
    Aptitude.find({
      user: userId,
      createdAt: { $gte: date },
    }),
    Game.find({
      user: userId,
      completedAt: { $gte: date },
    }),
  ]);

  const weeklyReport = {
    period: 'Last 7 days',
    summary: {
      interviewsCompleted: interviews.filter((i) => i.status === 'completed').length,
      aptitudeQuestionsAnswered: aptitude.reduce(
        (sum, a) => sum + a.totalQuestions,
        0
      ),
      gamesPlayed: games.length,
      totalPracticeTime: Math.round(
        interviews.reduce((sum, i) => sum + (i.duration || 0), 0) / 3600
      ),
    },
    dailyProgress: generateDailyProgress(interviews, aptitude, games),
    topicsReviewed: [
      ...new Set(aptitude.map((a) => a.topic)),
    ],
    improvements: [
      'Consistent practice schedule',
      'Steady score improvement',
    ],
  };

  res.status(200).json(
    formatResponse(true, 'Weekly report generated', weeklyReport, 200)
  );
});

// Helper function to generate daily progress
function generateDailyProgress(interviews, aptitude, games) {
  const dailyProgress = {};

  interviews.forEach((interview) => {
    const dateKey = interview.completedAt.toISOString().split('T')[0];
    if (!dailyProgress[dateKey]) {
      dailyProgress[dateKey] = { interviews: 0, aptitude: 0, games: 0 };
    }
    dailyProgress[dateKey].interviews++;
  });

  aptitude.forEach((apt) => {
    const dateKey = apt.createdAt.toISOString().split('T')[0];
    if (!dailyProgress[dateKey]) {
      dailyProgress[dateKey] = { interviews: 0, aptitude: 0, games: 0 };
    }
    dailyProgress[dateKey].aptitude++;
  });

  games.forEach((game) => {
    const dateKey = game.completedAt.toISOString().split('T')[0];
    if (!dailyProgress[dateKey]) {
      dailyProgress[dateKey] = { interviews: 0, aptitude: 0, games: 0 };
    }
    dailyProgress[dateKey].games++;
  });

  return dailyProgress;
}

export default {
  getDashboardStats,
  getDetailedAnalytics,
  getProgressReport,
  getWeeklyReport,
};