import { formatResponse, asyncHandler, calculateScore } from '../utils/helpers.js';
import { NotFoundError, ValidationError } from '../utils/errors.js';
import softSkillsData from '../data/softSkillsData.js';

// Model for tracking soft skills progress
import SoftSkill from '../models/SoftSkill.js';

export const getAllSkills = asyncHandler(async (req, res) => {
  const skills = Object.keys(softSkillsData).map((key) => ({
    id: softSkillsData[key].id,
    name: softSkillsData[key].name,
    icon: softSkillsData[key].icon,
    color: softSkillsData[key].color,
    description: softSkillsData[key].description,
    topicsCount: softSkillsData[key].topics.length,
    videosCount: softSkillsData[key].videos.length,
    quizCount: softSkillsData[key].quiz.length,
  }));

  res.status(200).json(
    formatResponse(true, 'Soft skills retrieved successfully', skills, 200)
  );
});

export const getSkillDetail = asyncHandler(async (req, res) => {
  const { skillId } = req.params;

  const skill = softSkillsData[skillId];
  if (!skill) {
    throw new NotFoundError('Skill not found');
  }

  res.status(200).json(
    formatResponse(true, 'Skill details retrieved', skill, 200)
  );
});

export const getTopicDetail = asyncHandler(async (req, res) => {
  const { skillId, topicId } = req.params;

  const skill = softSkillsData[skillId];
  if (!skill) {
    throw new NotFoundError('Skill not found');
  }

  const topic = skill.topics.find((t) => t.id === topicId);
  if (!topic) {
    throw new NotFoundError('Topic not found');
  }

  res.status(200).json(
    formatResponse(true, 'Topic details retrieved', topic, 200)
  );
});

export const completeQuiz = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { skillId, answers } = req.body;

  const skill = softSkillsData[skillId];
  if (!skill) {
    throw new NotFoundError('Skill not found');
  }

  const quiz = skill.quiz;
  if (!quiz || quiz.length === 0) {
    throw new ValidationError('No quiz available for this skill');
  }

  // Calculate score
  let correctCount = 0;
  const responses = [];

  answers.forEach((answerIndex, questionIndex) => {
    if (questionIndex < quiz.length) {
      const question = quiz[questionIndex];
      const isCorrect = answerIndex === question.correctAnswer;

      if (isCorrect) correctCount++;

      responses.push({
        questionId: question.id,
        userAnswer: answerIndex,
        correctAnswer: question.correctAnswer,
        isCorrect,
      });
    }
  });

  const score = calculateScore(correctCount, quiz.length);

  // Save to database
  const softSkillRecord = new SoftSkill({
    user: userId,
    skillId,
    score,
    correctAnswers: correctCount,
    totalQuestions: quiz.length,
    responses,
  });

  await softSkillRecord.save();

  res.status(201).json(
    formatResponse(
      true,
      'Quiz completed successfully',
      {
        score,
        correctCount,
        totalQuestions: quiz.length,
        accuracy: Math.round((correctCount / quiz.length) * 100),
        passed: score >= 70,
        responses,
      },
      201
    )
  );
});

export const getUserProgress = asyncHandler(async (req, res) => {
  const userId = req.userId;

  const records = await SoftSkill.find({ user: userId }).sort({ createdAt: -1 });

  const progress = {
    skillsAttempted: [...new Set(records.map((r) => r.skillId))].length,
    totalAttempts: records.length,
    averageScore:
      records.length > 0
        ? Math.round(records.reduce((sum, r) => sum + r.score, 0) / records.length)
        : 0,
    skillProgress: {},
  };

  // Group by skill
  records.forEach((record) => {
    if (!progress.skillProgress[record.skillId]) {
      progress.skillProgress[record.skillId] = {
        attempts: 0,
        bestScore: 0,
        averageScore: 0,
        scores: [],
      };
    }

    const skillData = progress.skillProgress[record.skillId];
    skillData.attempts++;
    skillData.scores.push(record.score);
    skillData.bestScore = Math.max(skillData.bestScore, record.score);
    skillData.averageScore = Math.round(
      skillData.scores.reduce((a, b) => a + b, 0) / skillData.attempts
    );
  });

  res.status(200).json(
    formatResponse(true, 'Progress retrieved successfully', progress, 200)
  );
});

export const markChecklistItem = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { skillId, itemId, completed } = req.body;

  // In a real application, save to database
  // For now, return success

  res.status(200).json(
    formatResponse(
      true,
      'Checklist item marked',
      { skillId, itemId, completed },
      200
    )
  );
});

export default {
  getAllSkills,
  getSkillDetail,
  getTopicDetail,
  completeQuiz,
  getUserProgress,
  markChecklistItem,
};