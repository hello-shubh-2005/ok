import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    // Basic Info
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true, // ✅ Unique index automatically created
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },

    // Profile
    avatar: {
      type: String,
      default: null,
    },
    bio: {
      type: String,
      default: '',
      maxlength: [500, 'Bio must not exceed 500 characters'],
    },
    phone: {
      type: String,
      default: null,
    },
    location: {
      type: String,
      default: null,
    },

    // Education
    degree: {
      type: String,
      default: null,
    },
    branch: {
      type: String,
      default: null,
    },
    cgpa: {
      type: Number,
      default: 0,
      min: 0,
      max: 10,
    },
    yearOfPassing: {
      type: Number,
      default: null,
    },

    // Social Links
    linkedinUrl: {
      type: String,
      default: null,
    },
    githubUrl: {
      type: String,
      default: null,
    },

    // Profile Completion
    profileCompletion: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // Statistics
    stats: {
      totalInterviews: { type: Number, default: 0 },
      averageScore: { type: Number, default: 0 },
      practiceHours: { type: Number, default: 0 },
      skillsCount: { type: Number, default: 0 },
      resumesCount: { type: Number, default: 0 },
    },

    // Preferences
    preferences: {
      targetRole: { type: String, default: null },
      targetCompanies: [{ type: String }],
      preferredLanguage: { type: String, default: 'en' },
      theme: { type: String, enum: ['light', 'dark'], default: 'light' },
      notificationsEnabled: { type: Boolean, default: true },
    },

    // Status
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationToken: {
      type: String,
      default: null,
      select: false,
    },

    // Last Login
    lastLoginAt: {
      type: Date,
      default: null,
    },
    refreshToken: {
      type: String,
      default: null,
      select: false,
    },
  },
  { timestamps: true } // ✅ Automatically handles createdAt & updatedAt
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare passwords
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
};

// Calculate profile completion
userSchema.methods.calculateProfileCompletion = function () {
  const fields = [
    'avatar',
    'bio',
    'phone',
    'location',
    'degree',
    'branch',
    'cgpa',
    'yearOfPassing',
    'linkedinUrl',
    'githubUrl',
  ];

  const completedFields = fields.filter((field) => this[field]).length;
  this.profileCompletion = Math.round(
    (completedFields / fields.length) * 100
  );

  return this.profileCompletion;
};

// Remove sensitive fields
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  delete user.verificationToken;
  return user;
};

// ✅ Keep only necessary index
userSchema.index({ createdAt: -1 });

const User = mongoose.model('User', userSchema);
export default User;