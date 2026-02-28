import express from 'express';
import { sendMessage, getChatHistory, getConversation, deleteConversation } from '../controllers/chatbotController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/message', sendMessage);
router.get('/history', getChatHistory);
router.get('/conversation/:conversationId', getConversation);
router.delete('/conversation/:conversationId', deleteConversation);

export default router;
