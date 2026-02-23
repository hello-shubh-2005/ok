const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
      select: false,
    },
    avatar: {
      type: String,
      default: null,
    },
    role: {
      type: String,
      enum: ['student', 'admin'],
      default: 'student',
    },
    bio: {
      type: String,
      default: '',
    },
    phone: {
      type: String,
      default: '',
    },
    interviewsCompleted: {
      type: Number,
      default: 0,
    },
    totalScore: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// ✅ FIXED: Hash password using callback - avoid 'next' shadowing
userSchema.pre('save', function (callback) {
  const user = this;

  // If password is not modified, skip hashing
  if (!user.isModified('password')) {
    return callback();
  }

  // Hash the password
  bcrypt.hash(user.password, 10, function (err, hash) {
    if (err) {
      return callback(err);
    }
    user.password = hash;
    callback();
  });
});

// ✅ Compare password method
userSchema.methods.comparePassword = function (enteredPassword) {
  return new Promise((resolve, reject) => {
    bcrypt.compare(enteredPassword, this.password, function (err, isMatch) {
      if (err) {
        reject(err);
      } else {
        resolve(isMatch);
      }
    });
  });
};

module.exports = mongoose.model('User', userSchema);