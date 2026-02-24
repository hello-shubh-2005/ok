import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import config from '../config/env.js';
import { formatResponse, asyncHandler } from '../utils/helpers.js';
import { ValidationError, UnauthorizedError, ConflictError } from '../utils/errors.js';
import { validateEmail, validatePassword } from '../utils/validators.js';

const generateTokens = (userId) => {
  const accessToken = jwt.sign(
    { userId },
    config.JWT_SECRET,
    { expiresIn: '1h' }
  );

  const refreshToken = jwt.sign(
    { userId },
    config.JWT_SECRET,
    { expiresIn: '7d' }
  );

  return { accessToken, refreshToken };
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  // Validation
  if (!name || !email || !password || !confirmPassword) {
    throw new ValidationError('All fields are required');
  }

  if (!validateEmail(email)) {
    throw new ValidationError('Invalid email address');
  }

  if (!validatePassword(password)) {
    throw new ValidationError('Password must be at least 6 characters');
  }

  if (password !== confirmPassword) {
    throw new ValidationError('Passwords do not match');
  }

  // Check if user exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ConflictError('Email already registered');
  }

  // Hash password
  const salt = await bcryptjs.genSalt(10);
  const hashedPassword = await bcryptjs.hash(password, salt);

  // Create user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  // Generate tokens
  const { accessToken, refreshToken } = generateTokens(user._id);

  // Save refresh token
  user.refreshToken = refreshToken;
  await user.save();

  // Response
  res.status(201).json(
    formatResponse(
      true,
      'User registered successfully',
      {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
        token: accessToken,
        refreshToken,
      },
      201
    )
  );
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    throw new ValidationError('Email and password are required');
  }

  // Find user
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new UnauthorizedError('Invalid credentials');
  }

  // Compare password
  const isPasswordValid = await bcryptjs.compare(password, user.password);
  if (!isPasswordValid) {
    throw new UnauthorizedError('Invalid credentials');
  }

  // Generate tokens
  const { accessToken, refreshToken } = generateTokens(user._id);

  // Save refresh token
  user.refreshToken = refreshToken;
  user.lastLogin = new Date();
  await user.save();

  // Response
  res.status(200).json(
    formatResponse(
      true,
      'Login successful',
      {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
        },
        token: accessToken,
        refreshToken,
      },
      200
    )
  );
});

export const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.userId);

  if (!user) {
    throw new UnauthorizedError('User not found');
  }

  res.status(200).json(
    formatResponse(true, 'Profile retrieved', user, 200)
  );
});

export const logout = asyncHandler(async (req, res) => {
  const user = await User.findById(req.userId);
  if (user) {
    user.refreshToken = null;
    await user.save();
  }

  res.status(200).json(
    formatResponse(true, 'Logged out successfully', null, 200)
  );
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword, confirmPassword } = req.body;

  if (!currentPassword || !newPassword || !confirmPassword) {
    throw new ValidationError('All fields are required');
  }

  if (newPassword !== confirmPassword) {
    throw new ValidationError('Passwords do not match');
  }

  if (!validatePassword(newPassword)) {
    throw new ValidationError('Password must be at least 6 characters');
  }

  const user = await User.findById(req.userId).select('+password');

  // Verify current password
  const isPasswordValid = await bcryptjs.compare(
    currentPassword,
    user.password
  );
  if (!isPasswordValid) {
    throw new UnauthorizedError('Current password is incorrect');
  }

  // Hash new password
  const salt = await bcryptjs.genSalt(10);
  user.password = await bcryptjs.hash(newPassword, salt);
  await user.save();

  res.status(200).json(
    formatResponse(true, 'Password changed successfully', null, 200)
  );
});

export const refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    throw new UnauthorizedError('Refresh token is required');
  }

  try {
    const decoded = jwt.verify(refreshToken, config.JWT_SECRET);
    const user = await User.findById(decoded.userId);

    if (!user || user.refreshToken !== refreshToken) {
      throw new UnauthorizedError('Invalid refresh token');
    }

    const { accessToken, refreshToken: newRefreshToken } = generateTokens(
      user._id
    );
    user.refreshToken = newRefreshToken;
    await user.save();

    res.status(200).json(
      formatResponse(
        true,
        'Token refreshed',
        {
          token: accessToken,
          refreshToken: newRefreshToken,
        },
        200
      )
    );
  } catch (error) {
    throw new UnauthorizedError('Invalid refresh token');
  }
});

export default {
  register,
  login,
  getProfile,
  logout,
  changePassword,
  refreshToken,
};