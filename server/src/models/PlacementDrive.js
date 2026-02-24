import mongoose from 'mongoose';

const placementDriveSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      default: 'Pan India',
    },
    
    // Eligibility
    eligibility: {
      degree: [String],
      branches: [String],
      cgpa: { type: Number, default: 0 },
      yearOfPassing: [Number],
    },
    
    // Package
    package: {
      ctc: { type: String, default: '' },
      base: { type: String, default: '' },
      bonus: { type: String, default: '' },
    },
    
    // Timeline
    applicationDeadline: Date,
    interviewDates: [Date],
    postedAt: {
      type: Date,
      default: Date.now,
    },
    
    // Selection Process
    selectionProcess: [String],
    roundsDuration: {
      aptitude: { type: String, default: '60 mins' },
      coding: { type: String, default: '45 mins' },
      technical: { type: String, default: '30-45 mins' },
      hr: { type: String, default: '20 mins' },
    },
    
    // Status
    status: {
      type: String,
      enum: ['Open', 'Closing Soon', 'Closed'],
      default: 'Open',
    },
    
    // Requirements
    skills: [String],
    description: String,
    jobDescription: String,
    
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

placementDriveSchema.index({ company: 1, postedAt: -1 });
placementDriveSchema.index({ status: 1 });
placementDriveSchema.index({ applicationDeadline: 1 });

const PlacementDrive = mongoose.model('PlacementDrive', placementDriveSchema);
export default PlacementDrive;