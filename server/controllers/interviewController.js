const Interview = require('../models/Interview');

// Create Interview
exports.createInterview = async (req, res) => {
  try {
    const { title, company, questions } = req.body;
    const interview = await Interview.create({
      userId: req.user.id,
      title,
      company,
      questions,
      startTime: new Date(),
    });
    res.status(201).json({ success: true, message: 'Interview created', interview });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get User Interviews
exports.getUserInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: interviews.length, interviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Interview by ID
exports.getInterviewById = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);
    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found' });
    }
    res.status(200).json({ success: true, interview });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Interview
exports.updateInterview = async (req, res) => {
  try {
    const { questions, endTime, score, feedback, status } = req.body;
    const interview = await Interview.findByIdAndUpdate(
      req.params.id,
      { questions, endTime, score, feedback, status },
      { new: true }
    );
    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found' });
    }
    res.status(200).json({ success: true, message: 'Interview updated', interview });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Interview
exports.deleteInterview = async (req, res) => {
  try {
    const interview = await Interview.findByIdAndDelete(req.params.id);
    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found' });
    }
    res.status(200).json({ success: true, message: 'Interview deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};