import User from '../models/User.js';
import { generateToken } from './jwtService.js';
import { AuthenticationError, ValidationError, ConflictError } from '../utils/errors.js';
import { validateEmail, validatePassword } from '../utils/validators.js';

export const registerUser = async (userData) => {
  const { name, email, password, confirmPassword } = userData;

  // Validation
  if (!name || !email || !password) {
    throw new ValidationError('All fields are required');
  }

  if (!validateEmail(email)) {
    throw new ValidationError('Please provide a valid email address');
  }

  if (!validatePassword(password)) {
    throw new ValidationError('Password must be at least 6 characters long');
  }

  if (password !== confirmPassword) {
    throw new ValidationError('Passwords do not match');
  }

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ConflictError('Email is already registered');
  }

  // Create user
  const user = new User({ name, email, password });
  await user.save();

  // Generate token
  const token = generateToken(user._id);

  return {
    user: user.toJSON(),
    token,
  };
};

export const loginUser = async (email, password) => {
  // Validation
  if (!email || !password) {
    throw new ValidationError('Email and password are required');
  }

  // Find user with password field
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new AuthenticationError('Invalid email or password');
  }

  // Check password
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new AuthenticationError('Invalid email or password');
  }

  // Update last login
  user.lastLoginAt = new Date();
  await user.save();

  // Generate token
  const token = generateToken(user._id);

  return {
    user: user.toJSON(),
    token,
  };
};

export const getUserById = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AuthenticationError('User not found');
  }
  return user.toJSON();
};

export default {
  registerUser,
  loginUser,
  getUserById,
};