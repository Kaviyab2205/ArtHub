import Razorpay from 'razorpay';
import dotenv from 'dotenv';

dotenv.config();

export const createOrder = async (req, res) => {
  try {
    const { amount } = req.body;

    // 🧩 Validate amount
    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid amount received.' });
    }

    // 🧩 Initialize Razorpay instance
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    // 🧮 Convert to smallest currency unit (paise)
    const options = {
      amount: Math.round(amount * 100), // e.g. ₹500 → 50000
      currency: 'INR',
      receipt: 'receipt_' + Date.now(),
    };

    const order = await razorpay.orders.create(options);

    console.log('✅ Razorpay order created:', order);
    res.status(200).json(order);
  } catch (error) {
    console.error('❌ Razorpay order creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create Razorpay order.',
      error: error.message,
    });
  }
};
