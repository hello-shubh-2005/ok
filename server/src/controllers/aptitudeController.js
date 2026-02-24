import Aptitude from '../models/Aptitude.js';
import { formatResponse, asyncHandler, calculateScore } from '../utils/helpers.js';
import { NotFoundError, ValidationError } from '../utils/errors.js';
import aptitudeQuestions from '../data/aptitudeQuestions.js';

export const getTopics = asyncHandler(async (req, res) => {
  const { category } = req.query;

  if (!category) {
    return res.status(400).json(
      formatResponse(false, 'Category is required', null, 400)
    );
  }

  const topics = aptitudeQuestions[category];

  if (!topics) {
    return res.status(404).json(
      formatResponse(false, 'Category not found', null, 404)
    );
  }

  const topicsList = Object.keys(topics).map((key) => ({
    id: topics[key].id,
    name: topics[key].name,
    description: topics[key].description,
    questionCount: topics[key].questions.length,
  }));

  res.status(200).json(
    formatResponse(true, 'Topics retrieved successfully', topicsList, 200)
  );
});

export const getTopicDetail = asyncHandler(async (req, res) => {
  const { category, topicId } = req.params;

  const categoryData = aptitudeQuestions[category];
  if (!categoryData) {
    throw new NotFoundError('Category not found');
  }

  const topic = categoryData[topicId];
  if (!topic) {
    throw new NotFoundError('Topic not found');
  }

  res.status(200).json(
    formatResponse(true, 'Topic details retrieved', topic, 200)
  );
});

export const submitAnswers = asyncHandler(async (req, res) => {
  const { category, topicId, answers, timeTaken } = req.body;
  const userId = req.userId;

  if (!answers || !Array.isArray(answers)) {
    throw new ValidationError('Answers array is required');
  }

  const categoryData = aptitudeQuestions[category];
  if (!categoryData) {
    throw new NotFoundError('Category not found');
  }

  const topic = categoryData[topicId];
  if (!topic) {
    throw new NotFoundError('Topic not found');
  }

  // Calculate scores
  let correctCount = 0;
  const responses = [];

  answers.forEach((answer, index) => {
    const question = topic.questions[index];
    const isCorrect = answer === question.correctAnswer;

    if (isCorrect) correctCount++;

    responses.push({
      questionId: question.id,
      userAnswer: answer,
      correctAnswer: question.correctAnswer,
      isCorrect,
      timeTaken: timeTaken[index] || 0,
    });
  });

  const score = calculateScore(correctCount, answers.length);
  const accuracy = (correctCount / answers.length) * 100;

  // Save to database
  const aptitudeRecord = new Aptitude({
    user: userId,
    topic: topicId,
    category,
    totalQuestions: answers.length,
    correctAnswers: correctCount,
    incorrectAnswers: answers.length - correctCount,
    score,
    accuracy,
    timeTaken,
    difficulty: 'medium',
    responses,
  });

  await aptitudeRecord.save();

  res.status(201).json(
    formatResponse(
      true,
      'Answers submitted successfully',
      {
        score,
        correctCount,
        totalQuestions: answers.length,
        accuracy: Math.round(accuracy),
        responses,
      },
      201
    )
  );
});

export const getUserProgress = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { category } = req.query;

  const query = { user: userId };
  if (category) {
    query.category = category;
  }

  const records = await Aptitude.find(query).sort({ createdAt: -1 });

  const progress = {
    totalAttempts: records.length,
    averageScore: records.length > 0
      ? Math.round(records.reduce((sum, r) => sum + r.score, 0) / records.length)
      : 0,
    bestScore: records.length > 0 ? Math.max(...records.map(r => r.score)) : 0,
    topicProgress: {},
  };

  // Group by topic
  records.forEach((record) => {
    if (!progress.topicProgress[record.topic]) {
      progress.topicProgress[record.topic] = {
        attempts: 0,
        bestScore: 0,
        averageScore: 0,
        scores: [],
      };
    }

    const topicData = progress.topicProgress[record.topic];
    topicData.attempts++;
    topicData.scores.push(record.score);
    topicData.bestScore = Math.max(topicData.bestScore, record.score);
    topicData.averageScore = Math.round(
      topicData.scores.reduce((a, b) => a + b, 0) / topicData.attempts
    );
  });

  res.status(200).json(
    formatResponse(true, 'Progress retrieved successfully', progress, 200)
  );
});

export default {
  getTopics,
  getTopicDetail,
  submitAnswers,
  getUserProgress,
};