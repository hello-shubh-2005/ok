import ChatHistory from '../models/ChatHistory.js';
import geminiService from '../services/geminiService.js';
import { formatResponse, asyncHandler } from '../utils/helpers.js';

// Send message to chatbot (REST fallback)
export const sendMessage = asyncHandler(async (req, res) => {
    const { message, conversationId } = req.body;
    const userId = req.userId;

    if (!message || !message.trim()) {
        return res.status(400).json(formatResponse(false, 'Message is required', null, 400));
    }

    // Get conversation history
    let history = [];
    if (conversationId) {
        const chatHistory = await ChatHistory.findOne({ _id: conversationId, userId });
        if (chatHistory) {
            history = chatHistory.messages.slice(-10);
        }
    }

    const response = await geminiService.chatbotResponse(message, history, userId);

    // Save to chat history
    let chat;
    if (conversationId) {
        chat = await ChatHistory.findOneAndUpdate(
            { _id: conversationId, userId },
            {
                $push: {
                    messages: [
                        { role: 'user', content: message, timestamp: new Date() },
                        { role: 'assistant', content: response, timestamp: new Date() },
                    ],
                },
                updatedAt: new Date(),
            },
            { new: true }
        );
    } else {
        chat = await ChatHistory.create({
            userId,
            title: message.substring(0, 50),
            messages: [
                { role: 'user', content: message, timestamp: new Date() },
                { role: 'assistant', content: response, timestamp: new Date() },
            ],
        });
    }

    res.status(200).json(
        formatResponse(true, 'Message sent', {
            message: response,
            conversationId: chat._id,
        })
    );
});

// Get chat history
export const getChatHistory = asyncHandler(async (req, res) => {
    const userId = req.userId;
    const conversations = await ChatHistory.find({ userId })
        .sort({ updatedAt: -1 })
        .select('title messages updatedAt')
        .limit(20);

    res.status(200).json(formatResponse(true, 'Chat history retrieved', conversations));
});

// Get single conversation
export const getConversation = asyncHandler(async (req, res) => {
    const { conversationId } = req.params;
    const userId = req.userId;

    const conversation = await ChatHistory.findOne({ _id: conversationId, userId });
    if (!conversation) {
        return res.status(404).json(formatResponse(false, 'Conversation not found', null, 404));
    }

    res.status(200).json(formatResponse(true, 'Conversation retrieved', conversation));
});

// Delete conversation
export const deleteConversation = asyncHandler(async (req, res) => {
    const { conversationId } = req.params;
    const userId = req.userId;

    await ChatHistory.findOneAndDelete({ _id: conversationId, userId });
    res.status(200).json(formatResponse(true, 'Conversation deleted'));
});

export default { sendMessage, getChatHistory, getConversation, deleteConversation };
