import express from 'express';
import * as hrCoachController from '../controllers/hrCoachController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.get('/questions', hrCoachController.getHRQuestions);

// Protected routes
router.use(authenticate);
router.post('/session/start', hrCoachController.startHRSession);
router.post('/session/answer', hrCoachController.submitAnswer);
router.post('/session/complete', hrCoachController.completeSession);
router.get('/history', hrCoachController.getSessionHistory);

export default router;