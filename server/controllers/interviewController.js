import Interview from '../models/Interview.js';

export const createInterview = async (req, res, next) => {
  try {
    const { company, position, date, time, difficulty, description, interviewType } =
      req.body;

    const interview = await Interview.create({
      user: req.userId,
      company,
      position,
      date,
      time,
      difficulty,
      description,
      interviewType,
      status: 'scheduled',
    });

    res.status(201).json({
      success: true,
      message: 'Interview created successfully',
      data: interview,
    });
  } catch (error) {
    next(error);
  }
};

export const getInterviews = async (req, res, next) => {
  try {
    const interviews = await Interview.find({ user: req.userId }).sort({
      date: -1,
    });

    res.json({
      success: true,
      data: interviews,
    });
  } catch (error) {
    next(error);
  }
};

export const getInterviewById = async (req, res, next) => {
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({ message: 'Interview not found' });
    }

    res.json({
      success: true,
      data: interview,
    });
  } catch (error) {
    next(error);
  }
};

export const updateInterview = async (req, res, next) => {
  try {
    const interview = await Interview.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      data: interview,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteInterview = async (req, res, next) => {
  try {
    await Interview.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Interview deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};