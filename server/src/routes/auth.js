import express from 'express';
import * as authController from '../controllers/authController.js';
import { authenticate } from '../middlewares/auth.js';
import { asyncHandler } from '../utils/helpers.js';

const router = express.Router();

// Public routes
router.post('/register', asyncHandler(authController.register));
router.post('/login', asyncHandler(authController.login));
router.post('/refresh-token', asyncHandler(authController.refreshToken));

// Protected routes
router.use(authenticate);
router.get('/profile', asyncHandler(authController.getProfile));
router.post('/logout', asyncHandler(authController.logout));
router.put('/change-password', asyncHandler(authController.changePassword));

export default router;