const User = require('../models/User');
const { generateToken } = require('../utils/jwt');

// Register User
exports.register = async (req, res) => {
  try {
    console.log('📍 Register endpoint hit');
    console.log('Body:', req.body);

    const { name, email, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
      console.log('❌ Missing fields');
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    // Check if user exists
    console.log('🔍 Checking if email exists...');
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('❌ Email already exists');
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    // Create new user
    console.log('✅ Creating user...');
    const user = await User.create({ name, email, password });
    console.log('✅ User created:', user._id);

    // Generate token
    const token = generateToken(user._id);
    console.log('✅ Token generated');

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('❌ Register Error:', error.message);
    console.error('Stack:', error.stack);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Login User
exports.login = async (req, res) => {
  try {
    console.log('📍 Login endpoint hit');

    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    // Find user and check password
    console.log('🔍 Finding user...');
    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      console.log('❌ User not found');
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    // Compare passwords
    console.log('🔍 Comparing passwords...');
    const isPasswordValid = await user.comparePassword(password);
    
    if (!isPasswordValid) {
      console.log('❌ Password mismatch');
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    // Generate token
    const token = generateToken(user._id);
    console.log('✅ Login successful');

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('❌ Login Error:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Current User
exports.getCurrentUser = async (req, res) => {
  try {
    const user = req.user;
    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Logout
exports.logout = async (req, res) => {
  try {
    res.status(200).json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};