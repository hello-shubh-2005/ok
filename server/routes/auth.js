import express from 'express';
import { register, login, logout } from '../controllers/authController.js';
import { validateRequest } from '../middlewares/validation.js';

const router = express.Router();

router.post('/register', validateRequest, register);
router.post('/login', validateRequest, login);
router.post('/logout', logout);

export default router;