import express from 'express';
import * as userController from '../controllers/userController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.get('/profile/:userId', userController.getPublicProfile);
router.get('/search', userController.searchUsers);
router.get('/leaderboard', userController.getLeaderboard);

// Protected routes
router.use(authenticate);
router.get('/me', userController.getUserProfile);
router.put('/profile', userController.updateProfile);
router.put('/preferences', userController.updatePreferences);
router.post('/change-password', userController.changePassword);
router.delete('/delete-account', userController.deleteAccount);

export default router;