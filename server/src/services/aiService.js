import { GoogleGenerativeAI } from '@google/generative-ai';
import config from '../config/env.js';
import { logger } from '../utils/logger.js';

const genAI = new GoogleGenerativeAI(config.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

export const generateInterviewQuestions = async (context, count = 5) => {
  try {
    const prompt = `Generate ${count} interview questions for the following context: ${context}. 
    Return as JSON array with fields: id, question, type, difficulty`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return JSON.parse(text);
  } catch (error) {
    logger.error(`Error generating questions: ${error.message}`);
    throw error;
  }
};

export const analyzeInterviewResponse = async (question, userAnswer) => {
  try {
    const prompt = `Analyze this interview response:
    Question: ${question}
    Answer: ${userAnswer}
    
    Provide feedback on: clarity, completeness, confidence, technical accuracy.
    Return as JSON with fields: score (0-100), feedback, suggestions`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return JSON.parse(text);
  } catch (error) {
    logger.error(`Error analyzing response: ${error.message}`);
    throw error;
  }
};

export const evaluateHRAnswer = async (question, answer) => {
  try {
    const prompt = `Evaluate this HR interview answer:
    Question: ${question}
    Answer: ${answer}
    
    Check for: STAR method, professionalism, authenticity, red flags.
    Return as JSON with: score (0-100), redFlags (array), improvements (array), overall_feedback`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return JSON.parse(text);
  } catch (error) {
    logger.error(`Error evaluating HR answer: ${error.message}`);
    throw error;
  }
};

export const analyzeResume = async (resumeText) => {
  try {
    const prompt = `Analyze this resume for ATS optimization:
    ${resumeText}
    
    Return as JSON with: atsScore (0-100), keywords (array), improvements (array), formatting_issues (array)`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return JSON.parse(text);
  } catch (error) {
    logger.error(`Error analyzing resume: ${error.message}`);
    throw error;
  }
};

export const predictInterviewSuccess = async (userProfile) => {
  try {
    const prompt = `Based on this candidate profile, predict interview success probability:
    ${JSON.stringify(userProfile)}
    
    Return as JSON with: success_probability (0-100), strengths (array), weaknesses (array), 
    recommendations (array), salary_estimate, timeline`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return JSON.parse(text);
  } catch (error) {
    logger.error(`Error predicting success: ${error.message}`);
    throw error;
  }
};

export default {
  generateInterviewQuestions,
  analyzeInterviewResponse,
  evaluateHRAnswer,
  analyzeResume,
  predictInterviewSuccess,
};