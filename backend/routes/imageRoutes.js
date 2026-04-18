import express from 'express';
import {
  getPublishedImages,
  getUserImages,
  publishImage,
  deleteImage,
  generateImage  // Add this import
} from '../controllers/imageController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/published', getPublishedImages);

// Protected routes (require authentication)
router.use(protect);

// Add this new route FIRST (before routes with :id parameter)
router.post('/generate', generateImage);  // Add this line

router.get('/my-images', getUserImages);
router.put('/:id/publish', publishImage);
router.delete('/:id', deleteImage);

export default router;