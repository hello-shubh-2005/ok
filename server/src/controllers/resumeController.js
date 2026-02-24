import Resume from '../models/Resume.js';
import { formatResponse, asyncHandler } from '../utils/helpers.js';
import { NotFoundError, ValidationError } from '../utils/errors.js';
import geminiService from '../services/geminiService.js';

export const createResume = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { title, template, contact, experience, education, skills, projects } = req.body;

  if (!title) {
    throw new ValidationError('Resume title is required');
  }

  // Create resume
  const resume = new Resume({
    user: userId,
    title,
    template: template || 'modern',
    contact: contact || {},
    experience: experience || [],
    education: education || [],
    skills: skills || [],
    projects: projects || [],
  });

  await resume.save();

  res.status(201).json(
    formatResponse(true, 'Resume created successfully', resume, 201)
  );
});

export const getResumes = asyncHandler(async (req, res) => {
  const userId = req.userId;

  const resumes = await Resume.find({ user: userId }).sort({ createdAt: -1 });

  res.status(200).json(
    formatResponse(true, 'Resumes retrieved successfully', resumes, 200)
  );
});

export const getResumeById = asyncHandler(async (req, res) => {
  const { resumeId } = req.params;
  const userId = req.userId;

  const resume = await Resume.findOne({ _id: resumeId, user: userId });
  if (!resume) {
    throw new NotFoundError('Resume not found');
  }

  res.status(200).json(
    formatResponse(true, 'Resume retrieved successfully', resume, 200)
  );
});

export const updateResume = asyncHandler(async (req, res) => {
  const { resumeId } = req.params;
  const userId = req.userId;
  const updateData = req.body;

  const resume = await Resume.findOneAndUpdate(
    { _id: resumeId, user: userId },
    updateData,
    { new: true, runValidators: true }
  );

  if (!resume) {
    throw new NotFoundError('Resume not found');
  }

  res.status(200).json(
    formatResponse(true, 'Resume updated successfully', resume, 200)
  );
});

export const analyzeResume = asyncHandler(async (req, res) => {
  const { resumeId } = req.params;
  const userId = req.userId;

  const resume = await Resume.findOne({ _id: resumeId, user: userId });
  if (!resume) {
    throw new NotFoundError('Resume not found');
  }

  // Create resume text for analysis
  const resumeText = `
    ${resume.contact.name || ''}
    ${resume.contact.email || ''} | ${resume.contact.phone || ''}
    
    SUMMARY
    ${resume.summary || 'Not provided'}
    
    EXPERIENCE
    ${resume.experience.map(e => `${e.company} - ${e.position}`).join('\n')}
    
    EDUCATION
    ${resume.education.map(e => `${e.institution} - ${e.degree}`).join('\n')}
    
    SKILLS
    ${resume.skills.join(', ')}
  `;

  // Analyze using Gemini
  const analysis = await geminiService.analyzeResume(resumeText);

  // Save analysis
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

export const setPrimaryResume = asyncHandler(async (req, res) => {
  const { resumeId } = req.params;
  const userId = req.userId;

  // Unset all other resumes as primary
  await Resume.updateMany({ user: userId }, { isPrimary: false });

  // Set this as primary
  const resume = await Resume.findOneAndUpdate(
    { _id: resumeId, user: userId },
    { isPrimary: true },
    { new: true }
  );

  if (!resume) {
    throw new NotFoundError('Resume not found');
  }

  res.status(200).json(
    formatResponse(true, 'Resume set as primary', resume, 200)
  );
});

export const deleteResume = asyncHandler(async (req, res) => {
  const { resumeId } = req.params;
  const userId = req.userId;

  const resume = await Resume.findOneAndDelete({ _id: resumeId, user: userId });

  if (!resume) {
    throw new NotFoundError('Resume not found');
  }

  res.status(200).json(
    formatResponse(true, 'Resume deleted successfully', null, 200)
  );
});

export default {
  createResume,
  getResumes,
  getResumeById,
  updateResume,
  analyzeResume,
  setPrimaryResume,
  deleteResume,
};