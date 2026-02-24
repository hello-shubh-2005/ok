import express from 'express';
import * as aptitudeController from '../controllers/aptitudeController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// All routes protected
router.use(authenticate);

// Get topics in a category
router.get('/topics/:category', aptitudeController.getTopics);

// Get topic details
router.get('/topics/:category/:topicId', aptitudeController.getTopicDetail);

// Submit answers
router.post('/submit', aptitudeController.submitAnswers);

// Get user progress
router.get('/progress', aptitudeController.getUserProgress);

export default router;