const express = require('express');
const {
  createInterview,
  getUserInterviews,
  getInterviewById,
  updateInterview,
  deleteInterview,
} = require('../controllers/interviewController');
const { authenticate } = require('../middlewares/auth');

const router = express.Router();

router.post('/', authenticate, createInterview);
router.get('/', authenticate, getUserInterviews);
router.get('/:id', authenticate, getInterviewById);
router.put('/:id', authenticate, updateInterview);
router.delete('/:id', authenticate, deleteInterview);

module.exports = router;