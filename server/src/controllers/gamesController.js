import { formatResponse, asyncHandler, calculateScore } from '../utils/helpers.js';
import { NotFoundError } from '../utils/errors.js';
import gamesData from '../data/gamesData.js';
import Game from '../models/Game.js';

export const getGames = asyncHandler(async (req, res) => {
  const games = Object.keys(gamesData).map((key) => ({
    id: gamesData[key].id,
    name: gamesData[key].name,
    subtitle: gamesData[key].subtitle,
    description: gamesData[key].description,
    estimatedTime: gamesData[key].estimatedTime,
    icon: gamesData[key].icon,
    color: gamesData[key].color,
    minScore: gamesData[key].minScore,
  }));

  res.status(200).json(
    formatResponse(true, 'Games retrieved successfully', games, 200)
  );
});

export const getGameDetail = asyncHandler(async (req, res) => {
  const { gameId } = req.params;

  const game = gamesData[gameId];
  if (!game) {
    throw new NotFoundError('Game not found');
  }

  res.status(200).json(
    formatResponse(true, 'Game details retrieved', game, 200)
  );
});

export const submitGameScore = asyncHandler(async (req, res) => {
  const { gameId, score, timeTaken, answers, difficulty, feedback } = req.body;
  const userId = req.userId;

  const game = gamesData[gameId];
  if (!game) {
    throw new NotFoundError('Game not found');
  }

  // Calculate accuracy
  let correctCount = 0;
  const responses = [];

  answers.forEach((answer, index) => {
    if (game.questions && game.questions[index]) {
      const question = game.questions[index];
      let isCorrect = false;

      // Different comparison logic for different game types
      if (gameId === 'fix-the-answer' || gameId === 'rephrase-me') {
        isCorrect = answer.trim().toLowerCase() === question.id;
      } else if (gameId === 'keyword-hunt') {
        isCorrect = answer.some((keyword) =>
          question.keywords.includes(keyword)
        );
      } else if (gameId === 'truth-or-bluff') {
        isCorrect = answer === question.answer;
      } else {
        isCorrect = answer === question.correctOrder?.toString();
      }

      if (isCorrect) correctCount++;

      responses.push({
        questionId: question.id,
        userAnswer: answer,
        correctAnswer: gameId === 'truth-or-bluff' ? question.answer : question.correctOrder,
        isCorrect,
      });
    }
  });

  const accuracy = calculateScore(correctCount, answers.length);
  const passed = score >= (game.minScore || 70);

  // Save game progress
  const gameRecord = new Game({
    user: userId,
    gameId,
    gameName: game.name,
    score,
    timeTaken,
    difficulty,
    answers,
    responses,
    accuracy,
    passed,
    feedback,
  });

  await gameRecord.save();

  res.status(201).json(
    formatResponse(
      true,
      'Game score submitted',
      {
        score,
        accuracy,
        passed,
        timeTaken,
        feedback: feedback || `Great effort! You scored ${score} points.`,
        nextGame: passed ? 'Try the next difficulty level!' : 'Practice more and try again!',
      },
      201
    )
  );
});

export const getUserGameProgress = asyncHandler(async (req, res) => {
  const userId = req.userId;

  const games = await Game.find({ user: userId }).sort({ createdAt: -1 });

  const progress = {
    gamesPlayed: games.length,
    gamesCompleted: games.filter((g) => g.passed).length,
    totalScore: games.reduce((sum, g) => sum + g.score, 0),
    averageScore:
      games.length > 0
        ? Math.round(games.reduce((sum, g) => sum + g.score, 0) / games.length)
        : 0,
    currentStreak: calculateStreak(games),
    gameProgress: {},
  };

  // Group by game
  games.forEach((game) => {
    if (!progress.gameProgress[game.gameId]) {
      progress.gameProgress[game.gameId] = {
        timesPlayed: 0,
        timesCompleted: 0,
        bestScore: 0,
        averageScore: 0,
        scores: [],
        lastPlayed: null,
      };
    }

    const gameData = progress.gameProgress[game.gameId];
    gameData.timesPlayed++;
    if (game.passed) gameData.timesCompleted++;
    gameData.scores.push(game.score);
    gameData.bestScore = Math.max(gameData.bestScore, game.score);
    gameData.averageScore = Math.round(
      gameData.scores.reduce((a, b) => a + b, 0) / gameData.timesPlayed
    );
    gameData.lastPlayed = game.completedAt;
  });

  res.status(200).json(
    formatResponse(true, 'Game progress retrieved', progress, 200)
  );
});

export const getGameLeaderboard = asyncHandler(async (req, res) => {
  const { gameId, limit = 10 } = req.query;

  const leaderboard = await Game.find(gameId ? { gameId } : {})
    .populate('user', 'name avatar')
    .sort({ score: -1 })
    .limit(parseInt(limit));

  res.status(200).json(
    formatResponse(true, 'Leaderboard retrieved', leaderboard, 200)
  );
});

// Helper function to calculate current streak
function calculateStreak(games) {
  if (games.length === 0) return 0;

  let streak = 0;
  const sortedGames = games.sort((a, b) => b.completedAt - a.completedAt);

  for (const game of sortedGames) {
    if (game.passed) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

export default {
  getGames,
  getGameDetail,
  submitGameScore,
  getUserGameProgress,
  getGameLeaderboard,
};