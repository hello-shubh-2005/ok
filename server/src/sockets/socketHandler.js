import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import config from '../config/env.js';
import { logger } from '../utils/logger.js';
import geminiService from '../services/geminiService.js';
import ChatHistory from '../models/ChatHistory.js';
import Interview from '../models/Interview.js';

let io;

export const initializeSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: config.FRONTEND_URL || 'http://localhost:5173',
            methods: ['GET', 'POST'],
            credentials: true,
        },
        pingTimeout: 60000,
        pingInterval: 25000,
    });

    // Authentication middleware
    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth.token;
            if (!token) {
                return next(new Error('Authentication required'));
            }
            const decoded = jwt.verify(token, config.JWT_SECRET);
            socket.userId = decoded.userId;
            next();
        } catch (error) {
            next(new Error('Invalid token'));
        }
    });

    io.on('connection', (socket) => {
        logger.success(`User connected: ${socket.userId}`);
        socket.join(`user_${socket.userId}`);

        // ── Real-time Interview Chat ──
        socket.on('interview:start', async (data) => {
            try {
                const { interviewType, company, position, difficulty } = data;
                const questions = await geminiService.generateInterviewQuestions({
                    company: company || 'General',
                    position: position || 'Software Engineer',
                    interviewType: interviewType || 'technical',
                    difficulty: difficulty || 'medium',
                    count: 5,
                });

                const interview = await Interview.create({
                    userId: socket.userId,
                    company: company || 'General',
                    position: position || 'Software Engineer',
                    interviewType: interviewType || 'technical',
                    difficulty: difficulty || 'medium',
                    questions: questions.map((q) => ({
                        text: q.text,
                        category: q.category,
                    })),
                    status: 'in_progress',
                    startedAt: new Date(),
                });

                socket.currentInterview = {
                    id: interview._id,
                    questions,
                    currentIndex: 0,
                    responses: [],
                    transcript: '',
                };

                socket.emit('interview:questions', {
                    interviewId: interview._id,
                    questions,
                    currentQuestion: questions[0],
                    totalQuestions: questions.length,
                });
            } catch (error) {
                logger.error(`Interview start error: ${error.message}`);
                socket.emit('interview:error', { message: 'Failed to start interview' });
            }
        });

        socket.on('interview:answer', async (data) => {
            try {
                const { answer, questionIndex } = data;
                const interview = socket.currentInterview;
                if (!interview) {
                    return socket.emit('interview:error', { message: 'No active interview' });
                }

                interview.responses.push({
                    questionIndex,
                    answer,
                    timestamp: new Date(),
                });
                interview.transcript += `\nQ: ${interview.questions[questionIndex]?.text}\nA: ${answer}\n`;

                // Generate follow-up or move to next question
                const nextIndex = questionIndex + 1;
                if (nextIndex < interview.questions.length) {
                    // Generate adaptive follow-up
                    const followUp = await geminiService.generateFollowUp(
                        interview.questions[questionIndex]?.text,
                        answer,
                        interview.questions[nextIndex]?.text
                    );

                    socket.emit('interview:next', {
                        currentQuestion: followUp || interview.questions[nextIndex],
                        questionIndex: nextIndex,
                        totalQuestions: interview.questions.length,
                    });
                } else {
                    // Interview complete - generate scores and feedback
                    const [scores, feedback] = await Promise.all([
                        geminiService.generateScores({
                            transcription: interview.transcript,
                            questionsAnswered: interview.responses.length,
                        }),
                        geminiService.analyzeInterviewPerformance({
                            transcription: interview.transcript,
                            durationSeconds: 0,
                            interviewType: 'technical',
                            questionsCount: interview.questions.length,
                        }),
                    ]);

                    await Interview.findByIdAndUpdate(interview.id, {
                        status: 'completed',
                        completedAt: new Date(),
                        transcript: interview.transcript,
                        score: scores,
                        feedback,
                        responses: interview.responses,
                    });

                    socket.emit('interview:complete', {
                        interviewId: interview.id,
                        scores,
                        feedback,
                    });

                    socket.currentInterview = null;
                }
            } catch (error) {
                logger.error(`Interview answer error: ${error.message}`);
                socket.emit('interview:error', { message: 'Failed to process answer' });
            }
        });

        socket.on('interview:end', async () => {
            try {
                const interview = socket.currentInterview;
                if (!interview) return;

                const [scores, feedback] = await Promise.all([
                    geminiService.generateScores({
                        transcription: interview.transcript,
                        questionsAnswered: interview.responses.length,
                    }),
                    geminiService.analyzeInterviewPerformance({
                        transcription: interview.transcript,
                        durationSeconds: 0,
                        interviewType: 'technical',
                        questionsCount: interview.questions.length,
                    }),
                ]);

                await Interview.findByIdAndUpdate(interview.id, {
                    status: 'completed',
                    completedAt: new Date(),
                    transcript: interview.transcript,
                    score: scores,
                    feedback,
                    responses: interview.responses,
                });

                socket.emit('interview:complete', {
                    interviewId: interview.id,
                    scores,
                    feedback,
                });

                socket.currentInterview = null;
            } catch (error) {
                logger.error(`Interview end error: ${error.message}`);
            }
        });

        // ── AI Chatbot ──
        socket.on('chatbot:message', async (data) => {
            try {
                const { message, conversationId } = data;

                socket.emit('chatbot:typing', { isTyping: true });

                // Get conversation history
                let history = [];
                if (conversationId) {
                    const chatHistory = await ChatHistory.findById(conversationId);
                    if (chatHistory) {
                        history = chatHistory.messages.slice(-10);
                    }
                }

                const response = await geminiService.chatbotResponse(message, history, socket.userId);

                // Save to chat history
                let chat;
                if (conversationId) {
                    chat = await ChatHistory.findByIdAndUpdate(
                        conversationId,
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
                        userId: socket.userId,
                        messages: [
                            { role: 'user', content: message, timestamp: new Date() },
                            { role: 'assistant', content: response, timestamp: new Date() },
                        ],
                    });
                }

                socket.emit('chatbot:typing', { isTyping: false });
                socket.emit('chatbot:response', {
                    message: response,
                    conversationId: chat._id,
                });
            } catch (error) {
                logger.error(`Chatbot error: ${error.message}`);
                socket.emit('chatbot:typing', { isTyping: false });
                socket.emit('chatbot:response', {
                    message: "I'm having trouble processing your request. Please try again.",
                    error: true,
                });
            }
        });

        // ── Notifications ──
        socket.on('notification:subscribe', () => {
            socket.join(`notifications_${socket.userId}`);
        });

        socket.on('disconnect', () => {
            logger.warn(`User disconnected: ${socket.userId}`);
        });
    });

    return io;
};

export const getIO = () => {
    if (!io) {
        throw new Error('Socket.io not initialized');
    }
    return io;
};

export const emitToUser = (userId, event, data) => {
    if (io) {
        io.to(`user_${userId}`).emit(event, data);
    }
};

export default { initializeSocket, getIO, emitToUser };
