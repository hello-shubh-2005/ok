import express from 'express';
import * as timeMachineController from '../controllers/timeMachineController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/predict', timeMachineController.generatePrediction);
router.get('/latest', timeMachineController.getLatestPrediction);
router.get('/history', timeMachineController.getPredictionHistory);

export default router;