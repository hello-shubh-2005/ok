import mongoose from 'mongoose';

const interviewSchema = new mongoose.Schema(
  {
    // Reference
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    interviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Interviewer',
      required: true,
    },
    
    // Basic Info
    company: {
      type: String,
      default: null,
    },
    position: {
      type: String,
      default: null,
    },
    objective: {
      type: String,
      default: 'General Interview Practice',
    },
    
    // Questions
    questions: [
      {
        id: String,
        text: String,
        category: String,
        aiGenerated: { type: Boolean, default: false },
      },
    ],
    
    // Recording & Transcription
    recordingUrl: {
      type: String,
      default: null,
    },
    transcription: {
      type: String,
      default: '',
    },
    duration: {
      type: Number,
      default: 0, // in seconds
    },
    
    // Status
    status: {
      type: String,
      enum: ['scheduled', 'in-progress', 'completed', 'cancelled'],
      default: 'scheduled',
    },
    
    // Feedback & Scoring
    feedback: {
      overall: { type: String, default: '' },
      strengths: [String],
      weaknesses: [String],
      improvements: [String],
      redFlags: [String],
      aiGenerated: { type: Boolean, default: false },
    },
    
    score: {
      technical: { type: Number, default: 0, min: 0, max: 100 },
      communication: { type: Number, default: 0, min: 0, max: 100 },
      confidence: { type: Number, default: 0, min: 0, max: 100 },
      problemSolving: { type: Number, default: 0, min: 0, max: 100 },
      overall: { type: Number, default: 0, min: 0, max: 100 },
    },
    
    // Interview Details
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium',
    },
    interviewType: {
      type: String,
      enum: ['technical', 'behavioral', 'hr', 'general'],
      default: 'general',
    },
    durationMinutes: {
      type: Number,
      default: 15,
    },
    
    // Timing
    scheduledAt: {
      type: Date,
      default: null,
    },
    startedAt: {
      type: Date,
      default: null,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Indexes for better query performance
interviewSchema.index({ user: 1, createdAt: -1 });
interviewSchema.index({ status: 1 });
interviewSchema.index({ createdAt: -1 });

// Method to calculate overall score
interviewSchema.methods.calculateOverallScore = function () {
  const weights = {
    technical: 0.35,
    communication: 0.30,
    confidence: 0.20,
    problemSolving: 0.15,
  };

  this.score.overall = Math.round(
    this.score.technical * weights.technical +
    this.score.communication * weights.communication +
    this.score.confidence * weights.confidence +
    this.score.problemSolving * weights.problemSolving
  );

  return this.score.overall;
};

const Interview = mongoose.model('Interview', interviewSchema);
export default Interview;