import mongoose from 'mongoose';

const interviewerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      default: '',
    },
    image: {
      type: String,
      default: null,
    },
    audio: {
      type: String,
      default: null,
    },
    
    // Personality Traits
    personality: {
      rapport: { type: Number, default: 5, min: 1, max: 10 },
      exploration: { type: Number, default: 5, min: 1, max: 10 },
      empathy: { type: Number, default: 5, min: 1, max: 10 },
      speed: { type: Number, default: 5, min: 1, max: 10 },
    },
    
    // Specialties
    specialties: [
      {
        type: String,
        enum: ['technical', 'behavioral', 'hr', 'startup', 'management'],
      },
    ],
    
    // AI Configuration
    systemPrompt: {
      type: String,
      default: '',
    },
    questionsPool: [String],
    
    // Statistics
    stats: {
      totalInterviews: { type: Number, default: 0 },
      averageRating: { type: Number, default: 0, min: 0, max: 5 },
      totalReviews: { type: Number, default: 0 },
    },
    
    // Reviews
    reviews: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        rating: Number,
        comment: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
    
    // Status
    isActive: {
      type: Boolean,
      default: true,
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

// Method to add review
interviewerSchema.methods.addReview = function (userId, rating, comment) {
  this.reviews.push({ userId, rating, comment });
  this.stats.totalReviews = this.reviews.length;
  
  // Calculate average rating
  const totalRating = this.reviews.reduce((sum, review) => sum + review.rating, 0);
  this.stats.averageRating = Number((totalRating / this.reviews.length).toFixed(1));
  
  return this.save();
};

const Interviewer = mongoose.model('Interviewer', interviewerSchema);
export default Interviewer;