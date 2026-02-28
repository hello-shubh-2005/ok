import SkillProfile from '../models/SkillProfile.js';
import geminiService from '../services/geminiService.js';
import { formatResponse, asyncHandler } from '../utils/helpers.js';

// Extract skills from text (resume/github/project)
export const extractSkills = asyncHandler(async (req, res) => {
    const { text, source = 'resume' } = req.body;
    const userId = req.userId;

    if (!text || !text.trim()) {
        return res.status(400).json(formatResponse(false, 'Text content is required', null, 400));
    }

    const skills = await geminiService.extractSkills(text, source);

    // Save or update skill profile
    let profile = await SkillProfile.findOne({ userId });
    if (profile) {
        // Merge skills, avoiding duplicates
        const existingNames = profile.skills.map((s) => s.name.toLowerCase());
        const newSkills = skills.filter((s) => !existingNames.includes(s.name.toLowerCase()));
        profile.skills.push(...newSkills);
        profile.extractedFrom = source;
        profile.lastUpdated = new Date();
        profile.calculateTotalScore();
        await profile.save();
    } else {
        profile = await SkillProfile.create({
            userId,
            skills,
            extractedFrom: source,
        });
        profile.calculateTotalScore();
        await profile.save();
    }

    res.status(200).json(
        formatResponse(true, 'Skills extracted successfully', {
            skills,
            profile,
        })
    );
});

// Get user skills
export const getSkillProfile = asyncHandler(async (req, res) => {
    const userId = req.userId;
    let profile = await SkillProfile.findOne({ userId });

    if (!profile) {
        profile = await SkillProfile.create({ userId, skills: [] });
    }

    res.status(200).json(formatResponse(true, 'Skill profile retrieved', profile));
});

// Update skill manually
export const updateSkill = asyncHandler(async (req, res) => {
    const userId = req.userId;
    const { skillId, proficiency, score } = req.body;

    const profile = await SkillProfile.findOne({ userId });
    if (!profile) {
        return res.status(404).json(formatResponse(false, 'Profile not found', null, 404));
    }

    const skill = profile.skills.id(skillId);
    if (!skill) {
        return res.status(404).json(formatResponse(false, 'Skill not found', null, 404));
    }

    if (proficiency) skill.proficiency = proficiency;
    if (score !== undefined) skill.score = score;
    profile.calculateTotalScore();
    await profile.save();

    res.status(200).json(formatResponse(true, 'Skill updated', profile));
});

// Add skill manually
export const addSkill = asyncHandler(async (req, res) => {
    const userId = req.userId;
    const { name, category, proficiency, score } = req.body;

    let profile = await SkillProfile.findOne({ userId });
    if (!profile) {
        profile = await SkillProfile.create({ userId, skills: [] });
    }

    profile.skills.push({ name, category: category || 'other', proficiency: proficiency || 'beginner', score: score || 50 });
    profile.calculateTotalScore();
    await profile.save();

    res.status(200).json(formatResponse(true, 'Skill added', profile));
});

// Delete skill
export const deleteSkill = asyncHandler(async (req, res) => {
    const userId = req.userId;
    const { skillId } = req.params;

    const profile = await SkillProfile.findOne({ userId });
    if (!profile) {
        return res.status(404).json(formatResponse(false, 'Profile not found', null, 404));
    }

    profile.skills.pull(skillId);
    profile.calculateTotalScore();
    await profile.save();

    res.status(200).json(formatResponse(true, 'Skill deleted', profile));
});

export default { extractSkills, getSkillProfile, updateSkill, addSkill, deleteSkill };
