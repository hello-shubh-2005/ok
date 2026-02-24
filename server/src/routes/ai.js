import express from 'express';
import * as aiInterviewController from '../controllers/aiInterviewController.js';
import * as aiAptitudeController from '../controllers/aiAptitudeController.js';
import * as aiResumeController from '../controllers/aiResumeController.js';
import * as aiTimeMachineController from '../controllers/aiTimeMachineController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.use(authenticate);

// Interview AI
router.post('/interviews/generate-questions', aiInterviewController.generateInterviewQuestions);
router.post('/interviews/:interviewId/analyze', aiInterviewController.analyzeInterview);

// Aptitude AI
router.post('/aptitude/explain-question', aiAptitudeController.explainQuestion);
router.post('/aptitude/similar-questions', aiAptitudeController.generateSimilarQuestions);

// Resume AI
router.post('/resume/:resumeId/analyze', aiResumeController.analyzeResumeForATS);
router.post('/resume/:resumeId/enhance', aiResumeController.enhanceResumeSection);

// Time Machine AI
router.post('/predictions/generate', aiTimeMachineController.generatePrediction);

export default router;