import express from 'express';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.get('/profile', authenticate, (req, res) => {
  res.json({ 
    success: true,
    message: 'User profile endpoint',
    userId: req.userId 
  });
});

router.put('/profile', authenticate, (req, res) => {
  res.json({ 
    success: true,
    message: 'Profile updated successfully' 
  });
});

export default router;