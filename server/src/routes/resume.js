import express from 'express';
import * as resumeController from '../controllers/resumeController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/', resumeController.createResume);
router.get('/', resumeController.getResumes);
router.get('/:resumeId', resumeController.getResumeById);
router.put('/:resumeId', resumeController.updateResume);
router.post('/:resumeId/analyze', resumeController.analyzeResume);
router.post('/:resumeId/set-primary', resumeController.setPrimaryResume);
router.delete('/:resumeId', resumeController.deleteResume);

export default router;