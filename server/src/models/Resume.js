import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    template: {
      type: String,
      default: 'modern',
      enum: ['modern', 'classic', 'minimal', 'creative'],
    },
    
    // Contact Information
    contact: {
      name: String,
      email: String,
      phone: String,
      location: String,
      linkedin: String,
      github: String,
      portfolio: String,
    },
    
    // Sections
    summary: {
      type: String,
      default: '',
    },
    
    experience: [
      {
        company: String,
        position: String,
        location: String,
        startDate: String,
        endDate: String,
        isCurrentlyWorking: Boolean,
        description: String,
      },
    ],
    
    education: [
      {
        institution: String,
        degree: String,
        field: String,
        graduationYear: String,
        cgpa: String,
      },
    ],
    
    skills: [String],
    
    projects: [
      {
        title: String,
        description: String,
        technologies: [String],
        link: String,
      },
    ],
    
    certifications: [
      {
        name: String,
        issuer: String,
        date: String,
      },
    ],
    
    languages: [String],
    
    // AI Analysis
    analysis: {
      atsScore: { type: Number, default: 0, min: 0, max: 100 },
      keywords: [String],
      suggestions: [String],
      lastAnalyzedAt: Date,
    },
    
    // Metadata
    isPrimary: {
      type: Boolean,
      default: false,
    },
    isPublic: {
      type: Boolean,
      default: false,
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

resumeSchema.index({ user: 1, createdAt: -1 });
resumeSchema.index({ user: 1, isPrimary: 1 });

const Resume = mongoose.model('Resume', resumeSchema);
export default Resume;