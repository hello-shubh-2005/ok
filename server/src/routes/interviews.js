import express from 'express';
import * as interviewerController from '../controllers/interviewerController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.get('/', interviewerController.getAllInterviewers);
router.get('/:interviewerId', interviewerController.getInterviewerDetail);
router.get('/specialty/:specialty', interviewerController.getInterviewersBySpecialty);

// Protected routes
router.use(authenticate);
router.post('/:interviewerId/rate', interviewerController.rateInterviewer);

export default router;