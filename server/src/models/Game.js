import mongoose from 'mongoose';

const gameSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    gameId: {
      type: String,
      required: true,
    },
    gameName: String,
    score: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    timeTaken: {
      type: Number,
      default: 0, // in seconds
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard', 'beginner', 'intermediate', 'advanced'],
      default: 'medium',
    },
    answers: [mongoose.Schema.Types.Mixed],
    responses: [
      {
        questionId: mongoose.Schema.Types.Mixed,
        userAnswer: mongoose.Schema.Types.Mixed,
        correctAnswer: mongoose.Schema.Types.Mixed,
        isCorrect: Boolean,
        timeSpent: Number,
      },
    ],
    passed: {
      type: Boolean,
      default: false,
    },
    accuracy: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    feedback: {
      overall: String,
      strengths: [String],
      improvements: [String],
    },
    streakContinued: {
      type: Boolean,
      default: false,
    },
    completedAt: {
      type: Date,
      default: Date.now,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

gameSchema.index({ user: 1, gameId: 1, createdAt: -1 });
gameSchema.index({ user: 1, score: -1 });
gameSchema.index({ gameId: 1, score: -1 });

const Game = mongoose.model('Game', gameSchema);
export default Game;