import express from 'express';
import * as placementController from '../controllers/placementController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.get('/', placementController.getPlacementDrives);
router.get('/:driveId', placementController.getDriveDetail);

// Protected routes
router.use(authenticate);
router.get('/:driveId/eligibility', placementController.checkEligibility);
router.get('/user/applied', placementController.getAppliedDrives);

export default router;