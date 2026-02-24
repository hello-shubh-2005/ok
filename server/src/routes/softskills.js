import express from 'express';
import * as softskillsController from '../controllers/softskillsController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.get('/', softskillsController.getAllSkills);
router.get('/:skillId', softskillsController.getSkillDetail);
router.get('/:skillId/topics/:topicId', softskillsController.getTopicDetail);

// Protected routes
router.use(authenticate);
router.post('/quiz/complete', softskillsController.completeQuiz);
router.get('/progress/user', softskillsController.getUserProgress);
router.post('/checklist/mark', softskillsController.markChecklistItem);

export default router;