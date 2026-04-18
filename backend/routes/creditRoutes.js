import express from 'express';
import {
  getCreditPlans,
  purchaseCredits,
  getCreditsBalance
} from '../controllers/creditController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/plans', getCreditPlans);
router.get('/balance', protect, getCreditsBalance);
router.post('/purchase', protect, purchaseCredits);

export default router;