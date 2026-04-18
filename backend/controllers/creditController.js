import User from '../models/User.js';

// Credit plans
const creditPlans = [
  {
    id: 'basic',
    name: 'Basic',
    credits: 100,
    price: 9.99,
    features: ['100 Credits', 'Text Generation', 'Image Generation']
  },
  {
    id: 'pro',
    name: 'Pro',
    credits: 500,
    price: 39.99,
    features: ['500 Credits', 'Priority Support', 'Faster Responses', 'Image Generation']
  },
  {
    id: 'premium',
    name: 'Premium',
    credits: 2000,
    price: 149.99,
    features: ['2000 Credits', '24/7 Priority Support', 'Fastest Responses', 'Priority Image Generation', 'API Access']
  }
];

// @desc    Get credit plans
// @route   GET /api/credits/plans
// @access  Public
export const getCreditPlans = async (req, res, next) => {
  try {
    res.json({
      success: true,
      plans: creditPlans
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Purchase credits
// @route   POST /api/credits/purchase
// @access  Private
export const purchaseCredits = async (req, res, next) => {
  try {
    const { planId } = req.body;
    const plan = creditPlans.find(p => p.id === planId);
    
    if (!plan) {
      return res.status(400).json({
        success: false,
        message: 'Invalid plan selected'
      });
    }
    
    // Here you would integrate with a payment gateway (Stripe, PayPal, etc.)
    // For now, we'll just add credits directly (for testing purposes)
    const user = await User.findById(req.user._id);
    user.credits += plan.credits;
    await user.save();
    
    res.json({
      success: true,
      message: `Successfully purchased ${plan.credits} credits`,
      credits: user.credits,
      transaction: {
        plan: plan.name,
        credits: plan.credits,
        amount: plan.price,
        date: new Date()
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user credits
// @route   GET /api/credits/balance
// @access  Private
export const getCreditsBalance = async (req, res, next) => {
  try {
    res.json({
      success: true,
      credits: req.user.credits
    });
  } catch (error) {
    next(error);
  }
};