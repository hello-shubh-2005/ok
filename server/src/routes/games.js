import express from 'express';
import * as gamesController from '../controllers/gamesController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/', gamesController.getGames);
router.get('/:gameId', gamesController.getGameDetail);
router.post('/submit', gamesController.submitGameScore);
router.get('/progress/user', gamesController.getUserGameProgress);

export default router;