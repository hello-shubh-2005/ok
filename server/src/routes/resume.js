import express from 'express';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', authenticate, (req, res) => {
  res.json({ 
    success: true,
    message: 'Get resumes',
    data: []
  });
});

router.post('/', authenticate, (req, res) => {
  res.json({ 
    success: true,
    message: 'Resume created successfully' 
  });
});

export default router;