import mongoose from 'mongoose';

const aptitudeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    topic: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['quantitative', 'verbal', 'logical'],
      required: true,
    },
    
    // Performance Metrics
    totalQuestions: {
      type: Number,
      default: 0,
    },
    correctAnswers: {
      type: Number,
      default: 0,
    },
    incorrectAnswers: {
      type: Number,
      default: 0,
    },
    skippedQuestions: {
      type: Number,
      default: 0,
    },
    
    // Scoring
    score: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    accuracy: {
      type: Number,
      default: 0,
    },
    timeTaken: {
      type: Number,
      default: 0, // in seconds
    },
    
    // Difficulty
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium',
    },
    
    // Attempts
    attempts: {
      type: Number,
      default: 1,
    },
    bestScore: {
      type: Number,
      default: 0,
    },
    
    // Detailed Responses
    responses: [
      {
        questionId: String,
        userAnswer: String,
        correctAnswer: String,
        isCorrect: Boolean,
        timeTaken: Number,
      },
    ],
    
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

// Index for queries
aptitudeSchema.index({ user: 1, topic: 1, createdAt: -1 });
aptitudeSchema.index({ user: 1, category: 1 });

// Method to calculate accuracy
aptitudeSchema.methods.calculateAccuracy = function () {
  if (this.totalQuestions === 0) return 0;
  this.accuracy = (this.correctAnswers / this.totalQuestions) * 100;
  return this.accuracy;
};

// Method to calculate score
aptitudeSchema.methods.calculateScore = function () {
  this.calculateAccuracy();
  this.score = Math.round(this.accuracy);
  return this.score;
};

const Aptitude = mongoose.model('Aptitude', aptitudeSchema);
export default Aptitude;