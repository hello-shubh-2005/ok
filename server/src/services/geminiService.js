import { GoogleGenerativeAI } from '@google/generative-ai';
import config from '../config/env.js';
import { logger } from '../utils/logger.js';

class GeminiAIService {
  constructor() {
    if (!config.GEMINI_API_KEY) {
      logger.warn('GEMINI_API_KEY is not set - AI features will use fallback responses');
      this.isAvailable = false;
      return;
    }
    this.client = new GoogleGenerativeAI(config.GEMINI_API_KEY);
    this.model = this.client.getGenerativeModel({ model: 'gemini-2.0-flash' });
    this.isAvailable = true;
  }

  async safeGenerate(prompt, fallback = {}) {
    if (!this.isAvailable) return fallback;
    try {
      const result = await this.model.generateContent(prompt);
      const text = result.response.text();
      const jsonMatch = text.match(/\{[\s\S]*\}/) || text.match(/\[[\s\S]*\]/);
      if (!jsonMatch) return fallback;
      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      logger.error(`Gemini API error: ${error.message}`);
      return fallback;
    }
  }

  // ─── Interview Questions ───
  async generateInterviewQuestions(context) {
    const { company = 'General', position = 'Software Engineer', interviewType = 'technical', difficulty = 'medium', count = 5 } = context;
    const prompt = `Generate ${count} interview questions for:
Company: ${company}, Position: ${position}, Type: ${interviewType}, Difficulty: ${difficulty}

Return ONLY a JSON array with format:
[{"id": 1, "text": "Question?", "category": "technical"}, ...]`;

    const result = await this.safeGenerate(prompt, []);
    if (Array.isArray(result)) return result;
    // Try extracting array from object
    try {
      const text = JSON.stringify(result);
      const arr = text.match(/\[[\s\S]*\]/);
      return arr ? JSON.parse(arr[0]) : this.getDefaultQuestions(count);
    } catch {
      return this.getDefaultQuestions(count);
    }
  }

  // ─── Adaptive Follow-up ───
  async generateFollowUp(question, answer, nextQuestion) {
    const prompt = `You are conducting a technical interview. The candidate just answered:
Q: "${question}"
A: "${answer}"

Generate ONE adaptive follow-up question that digs deeper into their response, then transition to: "${nextQuestion}"

Return JSON: {"text": "follow-up question text", "category": "technical", "isFollowUp": true}
Return ONLY valid JSON.`;

    const result = await this.safeGenerate(prompt, null);
    return result?.text ? result : { text: nextQuestion, category: 'technical', isFollowUp: false };
  }

  // ─── Performance Analysis ───
  async analyzeInterviewPerformance(interviewData) {
    const { transcription = '', durationSeconds = 0, interviewType = 'general', questionsCount = 5 } = interviewData;
    const durationMinutes = Math.round(durationSeconds / 60);

    const prompt = `Analyze this interview performance:
Type: ${interviewType}, Duration: ${durationMinutes} minutes, Questions: ${questionsCount}
Transcription: "${transcription}"

Return JSON:
{
  "overall": "Summary (2-3 sentences)",
  "strengths": ["str1", "str2", "str3"],
  "weaknesses": ["weak1", "weak2"],
  "improvements": ["suggestion1", "suggestion2"],
  "redFlags": [],
  "topicsToReview": ["topic1", "topic2"],
  "nextSteps": ["step1", "step2"]
}
Return ONLY valid JSON.`;

    return await this.safeGenerate(prompt, this.getDefaultFeedback());
  }

  // ─── Scoring ───
  async generateScores(interviewData) {
    const { transcription = '', questionsAnswered = 0 } = interviewData;

    const prompt = `Rate this interview (0-100):
Transcription: "${transcription}"
Questions Answered: ${questionsAnswered}

Return JSON:
{
  "technical": 0-100,
  "communication": 0-100,
  "confidence": 0-100,
  "problemSolving": 0-100,
  "overall": 0-100,
  "reasoning": "Brief explanation"
}
Return ONLY valid JSON.`;

    return await this.safeGenerate(prompt, this.getDefaultScores());
  }

  // ─── HR Answer Evaluation ───
  async evaluateHRAnswer(question, userAnswer) {
    const prompt = `You are an HR expert. Evaluate:
Question: "${question}"
Answer: "${userAnswer}"

Check for red flags: negativity, unrealistic expectations, vagueness, lack of enthusiasm, arrogance.
Check for STAR method usage.

Return JSON:
{
  "score": 0-100,
  "feedback": "Detailed feedback",
  "strengths": ["positive1"],
  "improvements": ["suggestion1"],
  "redFlags": [],
  "starMethodDetected": false,
  "betterAnswer": "Example better answer",
  "reasoning": "Why this score"
}
Return ONLY valid JSON.`;

    return await this.safeGenerate(prompt, this.getDefaultHREvaluation());
  }

  // ─── Resume Analysis ───
  async analyzeResume(resumeText) {
    const prompt = `Analyze this resume for ATS compatibility:
"""
${resumeText}
"""

Return JSON:
{
  "atsScore": 0-100,
  "keywords": ["keyword1", "keyword2"],
  "suggestions": ["suggestion1", "suggestion2"],
  "missingElements": ["element1"],
  "strengths": ["strength1"],
  "formatIssues": [],
  "improvementPriorities": ["priority1"]
}
Return ONLY valid JSON.`;

    return await this.safeGenerate(prompt, { atsScore: 0, keywords: [], suggestions: [] });
  }

  // ─── Skill Extraction ───
  async extractSkills(text, source = 'resume') {
    const prompt = `Extract technical and soft skills from this ${source}:
"""
${text}
"""

Categorize into: languages, frontend, backend, database, devops, softskills.
Assign proficiency: beginner, intermediate, advanced, expert.

Return JSON:
{
  "skills": [
    {"name": "JavaScript", "category": "languages", "proficiency": "advanced", "score": 85},
    {"name": "React", "category": "frontend", "proficiency": "intermediate", "score": 65}
  ]
}
Return ONLY valid JSON.`;

    const result = await this.safeGenerate(prompt, { skills: [] });
    return result.skills || [];
  }

  // ─── AI Chatbot ───
  async chatbotResponse(message, history = [], userId = null) {
    const historyText = history
      .map((h) => `${h.role === 'user' ? 'Student' : 'AI'}: ${h.content}`)
      .join('\n');

    const prompt = `You are MockMate AI, a friendly and knowledgeable placement preparation assistant. You help students with:
- Interview preparation tips
- Resume reviews and improvements
- Career guidance and company insights
- Technical concept explanations
- Aptitude problem solving
- Confidence building

Previous conversation:
${historyText}

Student: ${message}

Guidelines:
- Be encouraging and supportive
- Give specific, actionable advice
- Use simple language
- Keep responses concise (2-4 paragraphs max)
- If asked about a company, provide real preparation tips
- If asked a technical question, explain clearly

Respond naturally as a helpful mentor. Do NOT return JSON, just respond conversationally.`;

    if (!this.isAvailable) {
      return "I'm currently in offline mode. Please check that the AI service is configured properly. In the meantime, you can explore our practice modules and resources!";
    }

    try {
      const result = await this.model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      logger.error(`Chatbot error: ${error.message}`);
      return "I'm having trouble connecting right now. Please try again in a moment!";
    }
  }

  // ─── Time Machine Prediction ───
  async generateTimeMachinePrediction(userData) {
    const { interviewScores = {}, skills = [], experience = '', targetRole = 'Software Engineer', timeframe = 90 } = userData;

    const prompt = `Predict interview success for:
Target: ${targetRole}, Skills: ${skills.join(', ')}, Experience: ${experience}
Scores: Technical ${interviewScores.technical || 0}%, Communication ${interviewScores.communication || 0}%
Timeframe: ${timeframe} days

Use formula: Success = (Technical×0.30) + (Communication×0.25) + (Confidence×0.15) + (Aptitude×0.20) + (Experience×0.10)

Return JSON:
{
  "successProbability": 0-100,
  "timeline": "${timeframe} days",
  "currentScores": {"technical": 0, "communication": 0, "confidence": 0, "aptitude": 0, "experience": 0},
  "predictedScores": {"technical": 0, "communication": 0, "confidence": 0, "aptitude": 0, "experience": 0},
  "salaryRange": {"min": 0, "max": 0, "currency": "INR"},
  "skillGaps": ["gap1", "gap2"],
  "roadmap": ["week1-2", "week3-4", "week5-6"],
  "actionItems": ["action1", "action2"],
  "strengths": ["str1"],
  "improvementAreas": ["area1"]
}
Return ONLY valid JSON.`;

    return await this.safeGenerate(prompt, this.getDefaultPrediction());
  }

  // ─── Aptitude Explanation ───
  async explainAptitudeQuestion(question, correctAnswer, explanation = '') {
    const prompt = `Explain this aptitude question:
Question: "${question}", Answer: "${correctAnswer}"
${explanation ? `Hint: "${explanation}"` : ''}

Return JSON:
{
  "conceptExplained": "Main concept",
  "detailedExplanation": "Step-by-step",
  "formula": "If applicable",
  "shortcuts": ["shortcut1"],
  "commonMistakes": ["mistake1"],
  "practiceProblems": ["problem1"]
}
Return ONLY valid JSON.`;

    return await this.safeGenerate(prompt, {});
  }

  // ─── Resume Improvement Suggestions ───
  async getResumeImprovements(resumeData) {
    const prompt = `Suggest improvements for this resume:
Name: ${resumeData.personalInfo?.name || 'Unknown'}
Skills: ${resumeData.skills?.join(', ') || 'Not specified'}
Experience: ${JSON.stringify(resumeData.experience || [])}
Education: ${JSON.stringify(resumeData.education || [])}

Return JSON:
{
  "overallScore": 0-100,
  "suggestions": ["suggestion1", "suggestion2"],
  "missingKeywords": ["keyword1"],
  "formatTips": ["tip1"],
  "strengthAreas": ["area1"]
}
Return ONLY valid JSON.`;

    return await this.safeGenerate(prompt, { overallScore: 50, suggestions: [], missingKeywords: [] });
  }

  // ─── Detailed Feedback ───
  async generateDetailedFeedback(transcription, interviewType = 'general') {
    const prompt = `Generate detailed feedback for this interview:
Type: ${interviewType}
Transcription: "${transcription}"

Return JSON:
{
  "summary": "Overall assessment",
  "positiveAspects": ["aspect1"],
  "areasForImprovement": ["area1"],
  "actionItems": ["action1"],
  "resources": ["resource1"],
  "estimatedScore": 70
}
Return ONLY valid JSON.`;

    return await this.safeGenerate(prompt, {});
  }

  // ─── Default Helpers ───
  getDefaultQuestions(count = 5) {
    const questions = [
      { id: 1, text: 'Tell me about yourself and your background.', category: 'behavioral' },
      { id: 2, text: 'What are your biggest strengths and weaknesses?', category: 'behavioral' },
      { id: 3, text: 'Explain the concept of Object-Oriented Programming.', category: 'technical' },
      { id: 4, text: 'What is the difference between SQL and NoSQL databases?', category: 'technical' },
      { id: 5, text: "Describe a challenging project you've worked on.", category: 'situational' },
      { id: 6, text: 'How do you handle tight deadlines?', category: 'behavioral' },
      { id: 7, text: 'Explain the concept of REST APIs.', category: 'technical' },
    ];
    return questions.slice(0, count);
  }

  getDefaultFeedback() {
    return {
      overall: 'Interview completed. Continue practicing to improve.',
      strengths: ['Completed the interview session'],
      weaknesses: ['More detailed answers needed'],
      improvements: ['Practice technical explanations', 'Use STAR method'],
      redFlags: [],
      topicsToReview: ['Data Structures', 'System Design'],
      nextSteps: ['Take another mock interview', 'Review weak areas'],
    };
  }

  getDefaultScores() {
    return { technical: 60, communication: 65, confidence: 60, problemSolving: 65, overall: 62, reasoning: 'Default scores' };
  }

  getDefaultHREvaluation() {
    return {
      score: 70,
      feedback: 'Good response. Add more specific examples.',
      strengths: ['Clear communication'],
      improvements: ['Use STAR method', 'Add specific examples'],
      redFlags: [],
      starMethodDetected: false,
      betterAnswer: 'Structure your response using the STAR method.',
      reasoning: 'General evaluation',
    };
  }

  getDefaultPrediction() {
    return {
      successProbability: 65,
      timeline: '90 days',
      currentScores: { technical: 50, communication: 55, confidence: 50, aptitude: 55, experience: 40 },
      predictedScores: { technical: 70, communication: 72, confidence: 68, aptitude: 73, experience: 55 },
      salaryRange: { min: 300000, max: 600000, currency: 'INR' },
      skillGaps: ['System Design', 'Advanced DSA'],
      roadmap: ['Weeks 1-2: Core fundamentals', 'Weeks 3-4: Practice problems', 'Weeks 5-6: Mock interviews'],
      actionItems: ['Practice daily for 2 hours', 'Take weekly mock interviews'],
      strengths: ['Commitment to learning'],
      improvementAreas: ['Technical depth', 'Communication fluency'],
    };
  }
}

export default new GeminiAIService();