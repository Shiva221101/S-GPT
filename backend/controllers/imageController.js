import Image from '../models/Image.js';
import { generateImage as generateImageFromAI } from '../utils/openai.js';

// @desc    Get all published images
// @route   GET /api/images/published
// @access  Public
export const getPublishedImages = async (req, res, next) => {
  try {
    const images = await Image.find({ isPublished: true })
      .sort('-createdAt')
      .limit(50);

    res.json({
      success: true,
      images
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user images
// @route   GET /api/images/my-images
// @access  Private
export const getUserImages = async (req, res, next) => {
  try {
    const images = await Image.find({ userId: req.user._id })
      .sort('-createdAt');

    res.json({
      success: true,
      images
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Publish image
// @route   PUT /api/images/:id/publish
// @access  Private
export const publishImage = async (req, res, next) => {
  try {
    const image = await Image.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!image) {
      return res.status(404).json({
        success: false,
        message: 'Image not found'
      });
    }

    image.isPublished = true;
    await image.save();

    res.json({
      success: true,
      message: 'Image published successfully',   
      image
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete image
// @route   DELETE /api/images/:id
// @access  Private
export const deleteImage = async (req, res, next) => {
  try {
    const image = await Image.findOneAndDelete({ 
      _id: req.params.id,
      userId: req.user._id
    });

    if (!image) {
      return res.status(404).json({
        success: false,
        message: 'Image not found'
      });
    }

    res.json({
      success: true,
      message: 'Image deleted successfully'      
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Generate a new image
// @route   POST /api/images/generate
// @access  Private
export const generateImage = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: 'Prompt is required'
      });
    }
    
    console.log(`Generating image for user ${req.user._id}: ${prompt}`);
    
    // Generate image using the AI service
    const imageUrl = await generateImageFromAI(prompt);
    
    // Create a temporary ID for imageKit (since we're not using ImageKit)
    const tempImageKitId = `pollinations_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Save the generated image to database with all required fields
    const newImage = await Image.create({
      userId: req.user._id,
      userName: req.user.name,
      prompt: prompt,
      imageUrl: imageUrl,
      imageKitId: tempImageKitId,
      isPublished: false,
      creditsUsed: 5,
      createdAt: new Date()
    });
    
    res.json({
      success: true,
      image: {
        _id: newImage._id,
        imageUrl: imageUrl,
        prompt: prompt,
        userName: req.user.name,
        createdAt: newImage.createdAt,
        isPublished: newImage.isPublished
      },
      message: 'Image generated successfully'
    });
    
  } catch (error) {
    console.error('Generate image error:', error);
    next(error);
  }
};