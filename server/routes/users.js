import express from 'express';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// Add your user routes here
router.get('/profile', authenticate, (req, res) => {
  res.json({ message: 'User profile endpoint' });
});

export default router;