import Chat from '../models/Chat.js';
import User from '../models/User.js';
import { generateTextResponse, generateImage } from '../utils/openai.js';
import imagekit from '../config/imagekit.js';

// @desc    Get all user chats
// @route   GET /api/chats
// @access  Private
export const getChats = async (req, res, next) => {
  try {
    const chats = await Chat.find({ userId: req.user._id })
      .sort('-updatedAt')
      .select('-messages');
    
    res.json({
      success: true,
      chats
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single chat
// @route   GET /api/chats/:id
// @access  Private
export const getChat = async (req, res, next) => {
  try {
    const chat = await Chat.findOne({
      _id: req.params.id,
      userId: req.user._id
    });
    
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat not found'
      });
    }
    
    res.json({
      success: true,
      chat
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new chat
// @route   POST /api/chats
// @access  Private
export const createChat = async (req, res, next) => {
  try {
    const chat = await Chat.create({
      userId: req.user._id,
      name: 'New Chat',
      messages: []
    });
    
    res.status(201).json({
      success: true,
      chat
    });
  } catch (error) {
    console.error('createChat error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Send message to chat
// @route   POST /api/chats/:id/messages
// @access  Private
export const sendMessage = async (req, res, next) => {
  try {
    const { message, mode, isPublished } = req.body;
    const chat = await Chat.findOne({
      _id: req.params.id,
      userId: req.user._id
    });
    
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat not found'
      });
    }
    
    // Add user message
    const userMessage = {
      role: 'user',
      content: message,
      timestamp: new Date()
    };
    chat.messages.push(userMessage);
    
    let assistantMessage;
    let creditsUsed = 1;
    
    if (mode === 'image') {
      // Check if user has enough credits for image generation (5 credits)
      if (req.user.credits < 5) {
        return res.status(403).json({
          success: false,
          message: 'Insufficient credits. Need 5 credits for image generation.',
          credits: req.user.credits
        });
      }
      
      creditsUsed = 5;
      
      // Generate image using OpenAI DALL-E
      const imageUrl = await generateImage(message);
      
      // Upload to ImageKit
      const uploadResponse = await imagekit.upload({
        file: imageUrl,
        fileName: `generated-${Date.now()}.png`,
        folder: '/generated-images'
      });
      
      assistantMessage = {
        role: 'assistant',
        content: uploadResponse.url,
        isImage: true,
        timestamp: new Date()
      };
      
      // Save image to database if published
      if (isPublished) {
        const Image = (await import('../models/Image.js')).default;
        await Image.create({
          userId: req.user._id,
          userName: req.user.name,
          prompt: message,
          imageUrl: uploadResponse.url,
          imageKitId: uploadResponse.fileId,
          isPublished: true,
          creditsUsed: creditsUsed
        });
      }
    } else {
      // Generate text response using OpenAI
      const messagesForAI = chat.messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));
      
      const aiResponse = await generateTextResponse(messagesForAI);
      
      assistantMessage = {
        role: 'assistant',
        content: aiResponse,
        isImage: false,
        timestamp: new Date()
      };
    }
    
    // Add assistant message
    chat.messages.push(assistantMessage);
    chat.updatedAt = new Date();
    
    // Update chat name if it's the first message
    if (chat.messages.length === 2) {
      chat.name = message.length > 30 ? message.substring(0, 30) + '...' : message;
    }
    
    await chat.save();
    
    // Deduct credits from user
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { credits: -creditsUsed }
    });
    
    res.json({
      success: true,
      message: assistantMessage,
      creditsRemaining: req.user.credits - creditsUsed
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete chat
// @route   DELETE /api/chats/:id
// @access  Private
export const deleteChat = async (req, res, next) => {
  try {
    const chat = await Chat.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });
    
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Chat deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};