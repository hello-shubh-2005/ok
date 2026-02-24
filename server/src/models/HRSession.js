import mongoose from 'mongoose';

const hrSessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    mode: {
      type: String,
      enum: ['quick', 'standard', 'full', 'stress'],
      default: 'standard',
    },
    category: {
      type: String,
      enum: ['personal', 'behavioral', 'situational', 'salary', 'mixed'],
      default: 'personal',
    },
    questions: [String],
    totalQuestions: Number,
    answers: [
      {
        questionIndex: Number,
        question: String,
        userAnswer: String,
        evaluation: mongoose.Schema.Types.Mixed,
        submittedAt: Date,
      },
    ],
    overallScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    redFlags: [String],
    recommendations: [String],
    status: {
      type: String,
      enum: ['in-progress', 'completed', 'abandoned'],
      default: 'in-progress',
    },
    startedAt: Date,
    completedAt: Date,
    timeLimit: Number,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

hrSessionSchema.index({ user: 1, createdAt: -1 });
hrSessionSchema.index({ status: 1 });

const HRSession = mongoose.model('HRSession', hrSessionSchema);
export default HRSession;