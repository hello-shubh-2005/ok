const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      default: '',
    },
    questions: [
      {
        questionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Question',
        },
        answer: String,
        voiceRecording: String,
        timestamp: Date,
      },
    ],
    startTime: {
      type: Date,
      default: Date.now,
    },
    endTime: {
      type: Date,
      default: null,
    },
    duration: {
      type: Number,
      default: 0,
    },
    score: {
      type: Number,
      default: 0,
    },
    feedback: {
      overallScore: Number,
      sentimentAnalysis: String,
      strengths: [String],
      improvements: [String],
      recommendations: [String],
    },
    status: {
      type: String,
      enum: ['ongoing', 'completed', 'paused'],
      default: 'ongoing',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Interview', interviewSchema);