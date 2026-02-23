import express from 'express';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', authenticate, (req, res) => {
  res.json({ 
    success: true,
    message: 'Get interviews endpoint',
    data: []
  });
});

router.post('/', authenticate, (req, res) => {
  res.json({ 
    success: true,
    message: 'Interview created successfully' 
  });
});

router.get('/:id', authenticate, (req, res) => {
  res.json({ 
    success: true,
    message: 'Get interview by ID',
    id: req.params.id
  });
});

export default router;