import mongoose from 'mongoose';

const timeMachineSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    userProfile: {
      interviewsCompleted: Number,
      averageInterviewScore: Number,
      averageAptitudeScore: Number,
      gamesCompleted: Number,
      improvementRate: Number,
      resumes: Number,
      practiceHours: Number,
    },
    aiPrediction: {
      successProbability: Number,
      estimatedCTC: String,
      timeline: String,
      strengths: [String],
      weaknesses: [String],
    },
    growthProjection: {
      current: Number,
      projected: Number,
      improvement: Number,
      months: Number,
    },
    strengths: [String],
    weaknesses: [String],
    timeframe: Number,
    recommendations: [String],
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

timeMachineSchema.index({ user: 1, createdAt: -1 });

const TimeMachinePrediction = mongoose.model(
  'TimeMachinePrediction',
  timeMachineSchema
);

export default TimeMachinePrediction;