import { formatResponse, asyncHandler, calculateScore } from '../utils/helpers.js';
import { NotFoundError } from '../utils/errors.js';
import { evaluateHRAnswer } from '../services/aiService.js';
import HRSession from '../models/HRSession.js';

const hrQuestions = {
  personal: [
    'Tell me about yourself',
    'Why do you want to work for our company?',
    'What are your strengths?',
    'What are your weaknesses?',
    'Where do you see yourself in 5 years?',
  ],
  behavioral: [
    'Tell me about a challenging situation you faced and how you overcame it',
    'Give an example of when you showed leadership',
    'Describe a time when you failed and what you learned from it',
    'Tell me about a time you had to work in a team',
    'Give an example of when you had to meet a tight deadline',
  ],
  situational: [
    'How would you handle a conflict with a colleague?',
    'What would you do if you disagreed with your manager?',
    'How would you prioritize multiple tasks with the same deadline?',
    'What would you do if you made a mistake at work?',
    'How would you handle criticism from your manager?',
  ],
  salary: [
    'What salary are you expecting?',
    'What are your salary expectations for this role?',
    'How much did you earn in your previous role?',
    'Would you accept a lower salary for better growth opportunities?',
    'What benefits are most important to you?',
  ],
};

export const getHRQuestions = asyncHandler(async (req, res) => {
  const questions = Object.entries(hrQuestions).map(([category, items]) => ({
    category,
    questions: items,
    count: items.length,
  }));

  res.status(200).json(
    formatResponse(true, 'HR questions retrieved', questions, 200)
  );
});

export const startHRSession = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { mode = 'standard', category = 'personal' } = req.body;

  const modeConfig = {
    quick: { questionCount: 3, timeLimit: 300 },
    standard: { questionCount: 8, timeLimit: 1800 },
    full: { questionCount: 12, timeLimit: 3600 },
    stress: { questionCount: 6, timeLimit: 900 },
  };

  const config = modeConfig[mode] || modeConfig.standard;
  const selectedQuestions = hrQuestions[category]?.slice(0, config.questionCount) || 
                            hrQuestions.personal.slice(0, config.questionCount);

  const session = new HRSession({
    user: userId,
    mode,
    category,
    questions: selectedQuestions,
    totalQuestions: selectedQuestions.length,
    startedAt: new Date(),
    timeLimit: config.timeLimit,
  });

  await session.save();

  res.status(201).json(
    formatResponse(
      true,
      'HR session started',
      {
        sessionId: session._id,
        questions: selectedQuestions,
        timeLimit: config.timeLimit,
      },
      201
    )
  );
});

export const submitAnswer = asyncHandler(async (req, res) => {
  const { sessionId, questionIndex, answer } = req.body;

  const session = await HRSession.findById(sessionId);
  if (!session) {
    throw new NotFoundError('Session not found');
  }

  const question = session.questions[questionIndex];
  if (!question) {
    throw new NotFoundError('Question not found');
  }

  // Evaluate with AI
  const evaluation = await evaluateHRAnswer(question, answer);

  // Store answer
  session.answers.push({
    questionIndex,
    question,
    userAnswer: answer,
    evaluation,
    submittedAt: new Date(),
  });

  await session.save();

  res.status(200).json(
    formatResponse(
      true,
      'Answer evaluated',
      {
        evaluation,
        nextQuestion: questionIndex + 1 < session.totalQuestions,
      },
      200
    )
  );
});

export const completeSession = asyncHandler(async (req, res) => {
  const { sessionId } = req.body;

  const session = await HRSession.findById(sessionId);
  if (!session) {
    throw new NotFoundError('Session not found');
  }

  // Calculate overall score
  const evaluations = session.answers.map((a) => a.evaluation.score || 0);
  const overallScore = Math.round(
    evaluations.reduce((a, b) => a + b, 0) / evaluations.length
  );

  // Identify red flags
  const redFlags = session.answers
    .flatMap((a) => a.evaluation.redFlags || [])
    .filter((flag, index, self) => self.indexOf(flag) === index);

  // Generate recommendations
  const recommendations = session.answers
    .flatMap((a) => a.evaluation.improvements || [])
    .filter((rec, index, self) => self.indexOf(rec) === index);

  session.completedAt = new Date();
  session.overallScore = overallScore;
  session.redFlags = redFlags;
  session.recommendations = recommendations;
  session.status = 'completed';

  await session.save();

  res.status(200).json(
    formatResponse(
      true,
      'Session completed',
      {
        overallScore,
        redFlags,
        recommendations,
        totalAnswered: session.answers.length,
        totalQuestions: session.totalQuestions,
      },
      200
    )
  );
});

export const getSessionHistory = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { limit = 10, page = 1 } = req.query;

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const sessions = await HRSession.find({ user: userId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const total = await HRSession.countDocuments({ user: userId });

  res.status(200).json(
    formatResponse(
      true,
      'Session history retrieved',
      {
        sessions,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(total / limit),
        },
      },
      200
    )
  );
});

export default {
  getHRQuestions,
  startHRSession,
  submitAnswer,
  completeSession,
  getSessionHistory,
};