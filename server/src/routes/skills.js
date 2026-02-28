import express from 'express';
import { extractSkills, getSkillProfile, updateSkill, addSkill, deleteSkill } from '../controllers/skillController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/extract', extractSkills);
router.get('/profile', getSkillProfile);
router.put('/update', updateSkill);
router.post('/add', addSkill);
router.delete('/:skillId', deleteSkill);

export default router;
