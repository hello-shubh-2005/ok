import express from 'express';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// Add your interview routes here
router.get('/', authenticate, (req, res) => {
  res.json({ message: 'Get interviews endpoint' });
});

export default router;