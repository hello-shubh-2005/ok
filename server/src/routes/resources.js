import express from 'express';
import * as resourcesController from '../controllers/resourcesController.js';

const router = express.Router();

// Public routes
router.get('/categories', resourcesController.getResourceCategories);
router.get('/', resourcesController.getAllResources);
router.get('/:category', resourcesController.getCategoryResources);
router.get('/:category/:resourceId', resourcesController.getResourceDetail);

export default router;