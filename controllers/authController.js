const User = require('../models/authModel');
const Token = require('../models/tokenModel');
const sendEmail = require('../utils/setEmail');
const crypto = require('crypto');

// ==========================
// User Registration
// ==========================
exports.userRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User with this email already exists" });
    }

    // Create user
    const user = new User({ name, email, password });
    await user.save();

    // Create verification token
    const token = new Token({
      token: crypto.randomBytes(16).toString('hex'),
      userId: user._id
    });
    await token.save();

    // Send verification email
    await sendEmail({
      from: 'noreply@ecommerce-api.com',
      to: user.email,
      subject: "Email Verification Link",
      text: `Hello,\n\nPlease verify your email by clicking this link: \n\n http://${req.headers.host}/api/confirmation/${token.token}`
    });

    res.status(201).json({
      message: "User registered successfully. Verification email sent.",
      user
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ==========================
// Email Confirmation
// ==========================
exports.postEmailConfirmation = async (req, res) => {
  try {
    const { token: tokenParam } = req.params;

    // Find the token
    const token = await Token.findOne({ token: tokenParam });
    if (!token) {
      return res.status(400).json({ error: "Invalid token or token may have expired" });
    }

    // Find the user linked to the token
    const user = await User.findById(token.userId);
    if (!user) {
      return res.status(400).json({ error: "We are unable to find user" });
    }

    // Check if user is already verified
    if (user.isVerified) {
      return res.status(400).json({ error: "Email is already verified, please log in to continue" });
    }

    // Verify the user
    user.isVerified = true;
    await user.save();

    // Delete the token so the link cannot be reused
    await Token.deleteOne({ _id: token._id });

    res.json({ message: "Your email has been verified" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};
