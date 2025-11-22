const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', {
        expiresIn: '30d',
    });
};

// In-memory OTP store (For demo purposes only. Use Redis/DB in production)
const otpStore = {};

// @desc    Send OTP
// @route   POST /api/auth/send-otp
// @access  Public
exports.sendOtp = async (req, res) => {
    const { mobile } = req.body;

    if (!mobile) {
        return res.status(400).json({ message: 'Mobile number is required' });
    }

    // Generate random 4-digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    // Store OTP
    otpStore[mobile] = otp;

    // Log OTP for testing
    console.log(`OTP for ${mobile}: ${otp}`);

    res.status(200).json({
        message: 'OTP sent successfully',
        otpId: 'mock_otp_id_' + Date.now(),
        // returning otp for easier testing in dev, remove in prod
        dev_otp: otp
    });
};

// @desc    Verify OTP and Login
// @route   POST /api/auth/verify-otp
// @access  Public
exports.verifyOtp = async (req, res) => {
    const { mobile, otp } = req.body;

    if (!mobile || !otp) {
        return res.status(400).json({ message: 'Mobile and OTP are required' });
    }

    const storedOtp = otpStore[mobile];

    if (!storedOtp || storedOtp !== otp) {
        return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    // Clear OTP after successful verification
    delete otpStore[mobile];

    // Check if user exists, if not create one (Mock registration)
    let user = await User.findOne({ mobile });

    if (!user) {
        user = await User.create({
            name: 'New User', // In a real app, we'd ask for name
            mobile,
        });
    }

    res.status(200).json({
        token: generateToken(user._id),
        user: {
            id: user._id,
            name: user.name,
            mobile: user.mobile,
            role: user.role,
        },
    });
};
