import express from 'express';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', authenticate, (req, res) => {
  res.json({ 
    success: true,
    message: 'Get practice modules',
    data: []
  });
});

router.post('/', authenticate, (req, res) => {
  res.json({ 
    success: true,
    message: 'Practice session created' 
  });
});

export default router;