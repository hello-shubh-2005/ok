import { GoogleGenerativeAI } from '@google/generative-ai';
import config from '../config/env.js';
import { logger } from '../utils/logger.js';

class GeminiAIService {
  constructor() {
    if (!config.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set in environment variables');
    }
    this.client = new GoogleGenerativeAI(config.GEMINI_API_KEY);
    this.model = this.client.getGenerativeModel({ model: 'gemini-pro' });
  }

  /**
   * Generate interview questions based on context
   */
  async generateInterviewQuestions(context) {
    try {
      const {
        company = 'General',
        position = 'Software Engineer',
        interviewType = 'technical',
        difficulty = 'medium',
        count = 5,
      } = context;

      const prompt = `Generate ${count} interview questions for the following context:
      
      Company: ${company}
      Position: ${position}
      Interview Type: ${interviewType}
      Difficulty Level: ${difficulty}
      
      Requirements:
      - Questions should be realistic and relevant to the role
      - Include a mix of technical, behavioral, and situational questions
      - Each question should be 1-2 sentences
      - Format as JSON array with id, text, and category fields
      - Return ONLY valid JSON, no extra text
      
      Example format:
      [
        {"id": 1, "text": "Question here?", "category": "technical"},
        {"id": 2, "text": "Question here?", "category": "behavioral"}
      ]`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();

      // Extract JSON from response
      const jsonMatch = responseText.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        logger.warn('Could not parse questions JSON, returning empty array');
        return [];
      }

      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      logger.error(`Error generating questions: ${error.message}`);
      throw error;
    }
  }

  /**
   * Analyze interview performance and provide feedback
   */
  async analyzeInterviewPerformance(interviewData) {
    try {
      const {
        transcription = '',
        durationSeconds = 0,
        interviewType = 'general',
        questionsCount = 5,
      } = interviewData;

      const durationMinutes = Math.round(durationSeconds / 60);

      const prompt = `Analyze this interview performance and provide detailed, constructive feedback:
      
      Interview Details:
      - Type: ${interviewType}
      - Duration: ${durationMinutes} minutes
      - Questions Answered: ${questionsCount}
      
      Transcription:
      "${transcription}"
      
      Provide feedback in JSON format with:
      {
        "overall": "Summary of overall performance (2-3 sentences)",
        "strengths": ["strength 1", "strength 2", "strength 3"],
        "weaknesses": ["area 1", "area 2"],
        "improvements": ["specific suggestion 1", "suggestion 2"],
        "redFlags": ["flag if present, empty array if none"],
        "topicsToReview": ["topic 1", "topic 2"],
        "nextSteps": ["actionable step 1", "step 2"]
      }
      
      Return ONLY valid JSON, no extra text.`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();

      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        logger.warn('Could not parse feedback JSON');
        return this.getDefaultFeedback();
      }

      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      logger.error(`Error analyzing interview: ${error.message}`);
      return this.getDefaultFeedback();
    }
  }

  /**
   * Generate scoring based on responses
   */
  async generateScores(interviewData) {
    try {
      const {
        transcription = '',
        questionsAnswered = 0,
        communicationQuality = 'average',
      } = interviewData;

      const prompt = `Rate this interview response on the following scale (0-100):
      
      Transcription: "${transcription}"
      
      Questions Answered: ${questionsAnswered}
      Communication Quality: ${communicationQuality}
      
      Provide scores in JSON format:
      {
        "technical": 0-100,
        "communication": 0-100,
        "confidence": 0-100,
        "problemSolving": 0-100,
        "overall": 0-100 (weighted average),
        "reasoning": "Brief explanation of scores"
      }
      
      Return ONLY valid JSON.`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();

      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        return this.getDefaultScores();
      }

      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      logger.error(`Error generating scores: ${error.message}`);
      return this.getDefaultScores();
    }
  }

  /**
   * Evaluate HR answers with red flag detection
   */
  async evaluateHRAnswer(question, userAnswer) {
    try {
      const prompt = `You are an HR expert. Evaluate this interview answer:
      
      Question: "${question}"
      Candidate's Answer: "${userAnswer}"
      
      Evaluate and provide feedback in JSON format:
      {
        "score": 0-100,
        "feedback": "Detailed constructive feedback",
        "strengths": ["positive aspect 1", "aspect 2"],
        "improvements": ["suggestion 1", "suggestion 2"],
        "redFlags": ["flag if present", "empty if none"],
        "betterAnswer": "Example of a better answer",
        "reasoning": "Why this score"
      }
      
      Red flags to check for:
      - Negativity or badmouthing previous employers
      - Unrealistic expectations (salary, work hours)
      - Vague or uncertain responses
      - Lack of enthusiasm
      - Over-confidence or arrogance
      
      Return ONLY valid JSON.`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();

      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        return this.getDefaultHREvaluation();
      }

      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      logger.error(`Error evaluating HR answer: ${error.message}`);
      return this.getDefaultHREvaluation();
    }
  }

  /**
   * Analyze resume for ATS compatibility
   */
  async analyzeResume(resumeText) {
    try {
      const prompt = `Analyze this resume for ATS (Applicant Tracking System) compatibility and provide suggestions:
      
      Resume Content:
      """
      ${resumeText}
      """
      
      Provide analysis in JSON format:
      {
        "atsScore": 0-100,
        "keywords": ["important keyword 1", "keyword 2"],
        "suggestions": ["suggestion 1", "suggestion 2", "suggestion 3"],
        "missingElements": ["missing element 1", "element 2"],
        "strengths": ["strength 1", "strength 2"],
        "formatIssues": ["issue 1 if present", "empty if none"],
        "improvementPriorities": ["priority 1", "priority 2"]
      }
      
      Focus on:
      - Industry keywords and skills
      - Format and structure
      - Quantifiable achievements
      - Relevant experience
      - Technical skills visibility
      
      Return ONLY valid JSON.`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();

      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        return { atsScore: 0, keywords: [], suggestions: [] };
      }

      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      logger.error(`Error analyzing resume: ${error.message}`);
      return { atsScore: 0, keywords: [], suggestions: [] };
    }
  }

  /**
   * Generate interview feedback based on transcription
   */
  async generateDetailedFeedback(transcription, interviewType = 'general') {
    try {
      const prompt = `Generate detailed, actionable feedback for this interview:
      
      Interview Type: ${interviewType}
      Transcription: "${transcription}"
      
      Provide feedback in JSON format:
      {
        "summary": "Overall assessment",
        "positiveAspects": ["aspect 1", "aspect 2"],
        "areasForImprovement": ["area 1", "area 2"],
        "actionItems": ["action 1", "action 2"],
        "resources": ["recommended resource 1", "resource 2"],
        "estimatedScore": 0-100
      }
      
      Return ONLY valid JSON.`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();

      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        return {};
      }

      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      logger.error(`Error generating feedback: ${error.message}`);
      return {};
    }
  }

  /**
   * Generate Time Machine prediction
   */
  async generateTimeMachinePrediction(userData) {
    try {
      const {
        interviewScores = {},
        skills = [],
        experience = '',
        targetRole = 'Software Engineer',
        timeframe = 90,
      } = userData;

      const prompt = `Based on this candidate profile, predict their interview success and growth trajectory:
      
      Current Profile:
      - Target Role: ${targetRole}
      - Current Scores: Technical ${interviewScores.technical || 0}%, Communication ${interviewScores.communication || 0}%
      - Skills: ${skills.join(', ')}
      - Experience: ${experience}
      - Time Frame: ${timeframe} days
      
      Provide prediction in JSON format:
      {
        "successProbability": 0-100,
        "timeline": "${timeframe} days",
        "strengths": ["strength 1", "strength 2"],
        "improvementAreas": ["area 1", "area 2"],
        "roadmap": ["week 1-2 goals", "week 3-4 goals", "week 5-6 goals"],
        "expectedOutcome": "Predicted outcome description",
        "salaryRange": {
          "min": estimated_min,
          "max": estimated_max,
          "currency": "INR"
        },
        "actionItems": ["action 1", "action 2", "action 3"],
        "resources": ["recommended resource 1", "resource 2"]
      }
      
      Return ONLY valid JSON.`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();

      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        return this.getDefaultPrediction();
      }

      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      logger.error(`Error generating prediction: ${error.message}`);
      return this.getDefaultPrediction();
    }
  }

  /**
   * Generate aptitude question explanation
   */
  async explainAptitudeQuestion(question, correctAnswer, explanation = '') {
    try {
      const prompt = `Explain this aptitude question in detail:
      
      Question: "${question}"
      Correct Answer: "${correctAnswer}"
      ${explanation ? `Original Explanation: "${explanation}"` : ''}
      
      Provide detailed explanation in JSON format:
      {
        "conceptExplained": "The main concept being tested",
        "detailedExplanation": "Step-by-step explanation",
        "formula": "If applicable, provide formula",
        "shortcuts": ["shortcut 1", "shortcut 2"],
        "commonMistakes": ["mistake 1", "mistake 2"],
        "similarProblems": ["similar problem 1", "problem 2"],
        "practiceProblems": ["practice problem 1", "problem 2"]
      }
      
      Return ONLY valid JSON.`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();

      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        return {};
      }

      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      logger.error(`Error explaining question: ${error.message}`);
      return {};
    }
  }

  /**
   * Helper: Get default feedback structure
   */
  getDefaultFeedback() {
    return {
      overall: 'Interview completed. Continue practicing to improve your performance.',
      strengths: ['Completed the interview'],
      weaknesses: ['Unable to provide specific feedback'],
      improvements: ['Practice more interview questions'],
      redFlags: [],
      topicsToReview: [],
      nextSteps: ['Take another interview to improve'],
    };
  }

  /**
   * Helper: Get default scores
   */
  getDefaultScores() {
    return {
      technical: 60,
      communication: 65,
      confidence: 60,
      problemSolving: 65,
      overall: 62,
      reasoning: 'Default scores assigned due to processing limitation',
    };
  }

  /**
   * Helper: Get default HR evaluation
   */
  getDefaultHREvaluation() {
    return {
      score: 70,
      feedback: 'Good response. Could be improved with more specific examples.',
      strengths: ['Clear communication'],
      improvements: ['Add more specific examples'],
      redFlags: [],
      betterAnswer: 'Consider adding STAR method structure to your response.',
      reasoning: 'Based on general evaluation criteria',
    };
  }

  /**
   * Helper: Get default prediction
   */
  getDefaultPrediction() {
    return {
      successProbability: 65,
      timeline: '90 days',
      strengths: ['Showing commitment to preparation'],
      improvementAreas: ['Technical depth', 'Communication fluency'],
      roadmap: [
        'Week 1-2: Focus on fundamentals',
        'Week 3-4: Practice medium-level questions',
        'Week 5-6: Take full-length mock interviews',
      ],
      expectedOutcome: 'Good chances of success with consistent practice',
      salaryRange: { min: 300000, max: 500000, currency: 'INR' },
      actionItems: ['Practice daily', 'Review weak areas', 'Take mock interviews'],
      resources: ['Online tutorials', 'Interview books', 'Practice platforms'],
    };
  }
}

export default new GeminiAIService();