import geminiService from '../services/geminiService.js';
import Resume from '../models/Resume.js';
import { formatResponse, asyncHandler } from '../utils/helpers.js';
import { NotFoundError } from '../utils/errors.js';

export const analyzeResumeForATS = asyncHandler(async (req, res) => {
  const { resumeId } = req.params;
  const userId = req.userId;

  const resume = await Resume.findOne({ _id: resumeId, user: userId });

  if (!resume) {
    throw new NotFoundError('Resume not found');
  }

  // Create resume text
  const resumeText = `
${resume.contact.name}
${resume.contact.email} | ${resume.contact.phone}

SUMMARY
${resume.summary}

EXPERIENCE
${resume.experience.map((e) => `${e.company} - ${e.position}\n${e.description}`).join('\n\n')}

EDUCATION
${resume.education.map((e) => `${e.institution} - ${e.degree}`).join('\n')}

SKILLS
${resume.skills.join(', ')}
  `;

  // Analyze using Gemini
  const analysis = await geminiService.analyzeResume(resumeText);

  // Update resume with analysis
  resume.analysis = {
    atsScore: analysis.atsScore || 0,
    keywords: analysis.keywords || [],
    suggestions: analysis.suggestions || [],
    lastAnalyzedAt: new Date(),
  };

  await resume.save();

  res.status(200).json(
    formatResponse(true, 'Resume analyzed successfully', resume.analysis, 200)
  );
});

export const enhanceResumeSection = asyncHandler(async (req, res) => {
  const { resumeId, section, content } = req.body;
  const userId = req.userId;

  const resume = await Resume.findOne({ _id: resumeId, user: userId });

  if (!resume) {
    throw new NotFoundError('Resume not found');
  }

  // Get enhancement suggestions
  const prompt = `Enhance this ${section} section of a resume:
Current content: ${content}

Provide:
1. Improved version with stronger action verbs
2. Better metrics/results
3. Industry keywords to add
4. 3-4 alternative versions`;

  // Call Gemini for enhancement
  // Implementation here

  res.status(200).json(
    formatResponse(true, 'Enhancement suggestions generated', {}, 200)
  );
});

export default {
  analyzeResumeForATS,
  enhanceResumeSection,
};