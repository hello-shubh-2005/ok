import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: {
        type: String,
        enum: ['languages', 'frontend', 'backend', 'database', 'devops', 'softskills', 'other'],
        default: 'other',
    },
    proficiency: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced', 'expert'],
        default: 'beginner',
    },
    score: { type: Number, default: 0, min: 0, max: 100 },
});

const skillProfileSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true,
        },
        skills: [skillSchema],
        extractedFrom: {
            type: String,
            enum: ['resume', 'github', 'manual', 'project'],
            default: 'manual',
        },
        githubUrl: { type: String, default: null },
        totalScore: { type: Number, default: 0 },
        lastUpdated: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

skillProfileSchema.methods.calculateTotalScore = function () {
    if (this.skills.length === 0) return 0;
    const total = this.skills.reduce((sum, skill) => sum + skill.score, 0);
    this.totalScore = Math.round(total / this.skills.length);
    return this.totalScore;
};

const SkillProfile = mongoose.model('SkillProfile', skillProfileSchema);
export default SkillProfile;
