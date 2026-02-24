import express from 'express';
import * as companyController from '../controllers/companyController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.get('/', companyController.getCompanies);
router.get('/:companyId', companyController.getCompanyDetail);

// Protected routes
router.use(authenticate);
router.post('/target', companyController.addTargetCompany);
router.post('/target/remove', companyController.removeTargetCompany);
router.get('/:companyId/stats', companyController.getCompanyStats);

export default router;