import express from 'express';
import * as analyticsController from '../controllers/analyticsController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.use(authenticate);

// Dashboard and stats
router.get('/dashboard', analyticsController.getDashboardStats);
router.get('/detailed', analyticsController.getDetailedAnalytics);
router.get('/progress-report', analyticsController.getProgressReport);
router.get('/weekly-report', analyticsController.getWeeklyReport);

export default router;