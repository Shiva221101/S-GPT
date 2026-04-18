import express from 'express';
import {
  getChats,
  getChat,
  createChat,
  sendMessage,
  deleteChat
} from '../controllers/chatController.js';
import { protect, checkCredits } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getChats)
  .post(createChat);

router.route('/:id')
  .get(getChat)
  .delete(deleteChat);

router.post('/:id/messages', checkCredits(1), sendMessage);

export default router;