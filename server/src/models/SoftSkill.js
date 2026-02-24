import mongoose from 'mongoose';

const softSkillSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    skillId: {
      type: String,
      required: true,
    },
    score: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    correctAnswers: {
      type: Number,
      default: 0,
    },
    totalQuestions: {
      type: Number,
      default: 0,
    },
    responses: [
      {
        questionId: String,
        userAnswer: mongoose.Schema.Types.Mixed,
        correctAnswer: mongoose.Schema.Types.Mixed,
        isCorrect: Boolean,
      },
    ],
    checklistItems: [
      {
        itemId: String,
        completed: Boolean,
        completedAt: Date,
      },
    ],
    videosWatched: [
      {
        videoId: String,
        watchedAt: Date,
        duration: Number,
      },
    ],
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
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

softSkillSchema.index({ user: 1, skillId: 1, createdAt: -1 });
softSkillSchema.index({ user: 1, score: -1 });

const SoftSkill = mongoose.model('SoftSkill', softSkillSchema);
export default SoftSkill;