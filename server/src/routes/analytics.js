import express from 'express';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', authenticate, (req, res) => {
  res.json({ 
    success: true,
    message: 'Get analytics',
    data: {
      totalInterviews: 0,
      successRate: 0,
      practiceHours: 0
    }
  });
});

export default router;