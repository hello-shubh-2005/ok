import express from 'express';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// Add your practice routes here
router.get('/', authenticate, (req, res) => {
  res.json({ message: 'Get practice modules endpoint' });
});

export default router;