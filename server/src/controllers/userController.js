import User from '../models/User.js';
import Interview from '../models/Interview.js';
import { formatResponse, asyncHandler } from '../utils/helpers.js';
import { NotFoundError, ValidationError, ConflictError } from '../utils/errors.js';
import { validateEmail, validateCGPA, validatePhoneNumber } from '../utils/validators.js';

export const updateProfile = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const {
    bio,
    phone,
    location,
    degree,
    branch,
    cgpa,
    yearOfPassing,
    linkedinUrl,
    githubUrl,
    avatar,
  } = req.body;

  const user = await User.findById(userId);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Validate inputs
  if (phone && !validatePhoneNumber(phone)) {
    throw new ValidationError('Invalid phone number');
  }

  if (cgpa !== undefined && !validateCGPA(cgpa)) {
    throw new ValidationError('CGPA must be between 0 and 10');
  }

  // Update fields
  if (bio !== undefined) user.bio = bio;
  if (phone !== undefined) user.phone = phone;
  if (location !== undefined) user.location = location;
  if (degree !== undefined) user.degree = degree;
  if (branch !== undefined) user.branch = branch;
  if (cgpa !== undefined) user.cgpa = cgpa;
  if (yearOfPassing !== undefined) user.yearOfPassing = yearOfPassing;
  if (linkedinUrl !== undefined) user.linkedinUrl = linkedinUrl;
  if (githubUrl !== undefined) user.githubUrl = githubUrl;
  if (avatar !== undefined) user.avatar = avatar;

  // Calculate profile completion
  user.calculateProfileCompletion();

  await user.save();

  res.status(200).json(
    formatResponse(
      true,
      'Profile updated successfully',
      user.toJSON(),
      200
    )
  );
});

export const updatePreferences = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const {
    targetRole,
    targetCompanies,
    preferredLanguage,
    theme,
    notificationsEnabled,
  } = req.body;

  const user = await User.findById(userId);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  if (targetRole) user.preferences.targetRole = targetRole;
  if (targetCompanies) user.preferences.targetCompanies = targetCompanies;
  if (preferredLanguage) user.preferences.preferredLanguage = preferredLanguage;
  if (theme) user.preferences.theme = theme;
  if (notificationsEnabled !== undefined)
    user.preferences.notificationsEnabled = notificationsEnabled;

  await user.save();

  res.status(200).json(
    formatResponse(
      true,
      'Preferences updated successfully',
      user.preferences,
      200
    )
  );
});

export const getUserProfile = asyncHandler(async (req, res) => {
  const userId = req.userId;

  const user = await User.findById(userId);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  res.status(200).json(
    formatResponse(
      true,
      'Profile retrieved successfully',
      user.toJSON(),
      200
    )
  );
});

export const getPublicProfile = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  const user = await User.findById(userId);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Return limited profile information
  const publicProfile = {
    id: user._id,
    name: user.name,
    avatar: user.avatar,
    bio: user.bio,
    linkedinUrl: user.linkedinUrl,
    githubUrl: user.githubUrl,
    stats: user.stats,
  };

  res.status(200).json(
    formatResponse(
      true,
      'Public profile retrieved',
      publicProfile,
      200
    )
  );
});

export const changePassword = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { currentPassword, newPassword, confirmPassword } = req.body;

  if (!currentPassword || !newPassword || !confirmPassword) {
    throw new ValidationError('All password fields are required');
  }

  if (newPassword !== confirmPassword) {
    throw new ValidationError('New passwords do not match');
  }

  if (newPassword.length < 6) {
    throw new ValidationError('New password must be at least 6 characters');
  }

  const user = await User.findById(userId).select('+password');
  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Verify current password
  const isPasswordValid = await user.comparePassword(currentPassword);
  if (!isPasswordValid) {
    throw new ValidationError('Current password is incorrect');
  }

  // Update password
  user.password = newPassword;
  await user.save();

  res.status(200).json(
    formatResponse(
      true,
      'Password changed successfully',
      null,
      200
    )
  );
});

export const deleteAccount = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { password } = req.body;

  if (!password) {
    throw new ValidationError('Password is required to delete account');
  }

  const user = await User.findById(userId).select('+password');
  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Verify password
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new ValidationError('Password is incorrect');
  }

  // Delete user and related data
  await User.findByIdAndDelete(userId);
  await Interview.deleteMany({ user: userId });

  res.status(200).json(
    formatResponse(
      true,
      'Account deleted successfully',
      null,
      200
    )
  );
});

export const getLeaderboard = asyncHandler(async (req, res) => {
  const { limit = 10, page = 1, sortBy = 'averageScore' } = req.query;

  const skip = (page - 1) * limit;

  const users = await User.find({ isActive: true })
    .select('name avatar stats profileCompletion')
    .sort({ [`stats.${sortBy}`]: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const total = await User.countDocuments({ isActive: true });

  const leaderboard = users.map((user, index) => ({
    rank: skip + index + 1,
    user: user.toJSON(),
  }));

  res.status(200).json(
    formatResponse(
      true,
      'Leaderboard retrieved',
      {
        leaderboard,
        pagination: {
          current: parseInt(page),
          total: Math.ceil(total / limit),
          count: users.length,
          total_items: total,
        },
      },
      200
    )
  );
});

export const searchUsers = asyncHandler(async (req, res) => {
  const { query, limit = 10 } = req.query;

  if (!query || query.length < 2) {
    throw new ValidationError('Search query must be at least 2 characters');
  }

  const users = await User.find(
    {
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } },
      ],
      isActive: true,
    },
    'name email avatar'
  ).limit(parseInt(limit));

  res.status(200).json(
    formatResponse(
      true,
      'Users found',
      users,
      200
    )
  );
});

export default {
  updateProfile,
  updatePreferences,
  getUserProfile,
  getPublicProfile,
  changePassword,
  deleteAccount,
  getLeaderboard,
  searchUsers,
};