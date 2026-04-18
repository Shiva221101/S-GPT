import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'User not found'
        });
      }

      next();
    } catch (error) {
      console.error('Auth error:', error);
      return res.status(401).json({
        success: false,
        message: 'Not authorized, token failed'
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, no token'
    });
  }
};

export const checkCredits = (requiredCredits = 1) => {
  return async (req, res, next) => {
    try {
      const user = await User.findById(req.user._id);
      
      if (user.credits < requiredCredits) {
        return res.status(403).json({
          success: false,
          message: `Insufficient credits. Need ${requiredCredits} credits.`,
          credits: user.credits
        });
      }
      
      next();
    } catch (error) {
      next(error);
    }
  };
};