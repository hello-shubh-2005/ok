import Interview from '../models/Interview.js';
import Interviewer from '../models/Interviewer.js';
import User from '../models/User.js';
import { NotFoundError, ValidationError } from '../utils/errors.js';
import geminiService from './geminiService.js';

export const createInterview = async (userId, data) => {
  const { interviewer, company, position, objective, durationMinutes, interviewType } = data;

  // Validate interviewer exists
  const interviewerDoc = await Interviewer.findById(interviewer);
  if (!interviewerDoc) {
    throw new NotFoundError('Interviewer not found');
  }

  // Create interview
  const newInterview = new Interview({
    user: userId,
    interviewer,
    company,
    position,
    objective,
    durationMinutes,
    interviewType,
    status: 'scheduled',
  });

  await newInterview.save();

  // Generate AI questions
  const questions = await geminiService.generateInterviewQuestions({
    company,
    position,
    interviewType,
    difficulty: 'medium',
  });

  newInterview.questions = questions;
  newInterview.save();

  // Update user stats
  const user = await User.findById(userId);
  user.stats.totalInterviews += 1;
  await user.save();

  return newInterview.populate('interviewer');
};

export const getInterviews = async (userId, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const interviews = await Interview.find({ user: userId })
    .populate('interviewer', 'name description image')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Interview.countDocuments({ user: userId });

  return {
    interviews,
    pagination: {
      current: page,
      total: Math.ceil(total / limit),
      count: interviews.length,
      total_items: total,
    },
  };
};

export const getInterviewById = async (interviewId, userId) => {
  const interview = await Interview.findOne({
    _id: interviewId,
    user: userId,
  }).populate('interviewer');

  if (!interview) {
    throw new NotFoundError('Interview not found');
  }

  return interview;
};

export const updateInterviewStatus = async (interviewId, userId, status) => {
  const interview = await Interview.findOne({
    _id: interviewId,
    user: userId,
  });

  if (!interview) {
    throw new NotFoundError('Interview not found');
  }

  interview.status = status;

  if (status === 'in-progress') {
    interview.startedAt = new Date();
  } else if (status === 'completed') {
    interview.completedAt = new Date();
  }

  await interview.save();
  return interview;
};

export const submitInterviewFeedback = async (interviewId, userId, feedbackData) => {
  const interview = await Interview.findOne({
    _id: interviewId,
    user: userId,
  });

  if (!interview) {
    throw new NotFoundError('Interview not found');
  }

  // Update scores
  interview.score = feedbackData.score;
  interview.feedback = feedbackData.feedback;
  interview.transcription = feedbackData.transcription || '';
  interview.duration = feedbackData.duration || 0;

  // Calculate overall score
  interview.calculateOverallScore();

  await interview.save();

  // Update user average score
  const user = await User.findById(userId);
  const allInterviews = await Interview.find({ user: userId });
  const totalScore = allInterviews.reduce((sum, int) => sum + int.score.overall, 0);
  user.stats.averageScore = Math.round(totalScore / allInterviews.length);
  await user.save();

  return interview;
};

export default {
  createInterview,
  getInterviews,
  getInterviewById,
  updateInterviewStatus,
  submitInterviewFeedback,
};