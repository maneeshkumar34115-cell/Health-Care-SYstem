const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Shared registration logic
const registerUser = async (req, res) => {
  const startTime = Date.now();
  try {
    console.log("----- INCOMING REGISTRATION -----");
    console.log("Timestamp:", new Date().toISOString());
    console.log("Raw payload keys:", Object.keys(req.body));

    const { name, email, password, age, gender, height, weight, known_diseases, allergies, lifestyle } = req.body;

    // --- Input Validation ---
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Name is required' });
    }
    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ error: 'Email is required' });
    }
    if (!password || typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    const cleanEmail = email.trim().toLowerCase();

    let user = await User.findOne({ email: cleanEmail });
    if (user) return res.status(400).json({ error: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // --- Sanitize & coerce fields ---
    const safeAge = age ? Number(age) : undefined;
    const safeHeight = height ? Number(height) : undefined;
    const safeWeight = weight ? Number(weight) : undefined;
    const safeDiseases = Array.isArray(known_diseases) ? known_diseases.filter(Boolean) : [];
    const safeAllergies = Array.isArray(allergies) ? allergies.filter(Boolean) : [];
    const safeLifestyle = {
      sleep_hours: lifestyle?.sleep_hours ? Number(lifestyle.sleep_hours) : 8,
      exercise_frequency: lifestyle?.exercise_frequency || 'Rarely',
      stress_level: ['Low', 'Medium', 'High'].includes(lifestyle?.stress_level) ? lifestyle.stress_level : 'Low'
    };

    user = new User({
      name: name.trim(),
      email: cleanEmail,
      password: hashedPassword,
      age: safeAge,
      gender,
      height: safeHeight,
      weight: safeWeight,
      known_diseases: safeDiseases,
      allergies: safeAllergies,
      lifestyle: safeLifestyle
    });

    await user.save();
    console.log(`✅ User registered: ${cleanEmail} (${Date.now() - startTime}ms)`);

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, { httpOnly: true, secure: false }).json({ message: 'Registered successfully', user: { id: user._id, name: user.name, email: user.email }});
  } catch (error) {
    console.error(`❌ REGISTER ERROR (${Date.now() - startTime}ms):`, error.message);
    console.error("Stack:", error.stack);

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    res.status(500).json({ error: 'Registration failed. Please try again.' });
  }
};

// Register
router.post('/register', registerUser);

// Signup (alias)
router.post('/signup', registerUser);

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, { httpOnly: true, secure: false }).json({ message: 'Logged in successfully', user: { id: user._id, name: user.name, email: user.email }});
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({ error: error.message || 'Server error' });
  }
});

// Logout
router.post('/logout', (req, res) => {
  res.clearCookie('token').json({ message: 'Logged out successfully' });
});

// Get Profile
router.get('/profile', async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(401).json({ error: 'Unauthorized' });
  }
});

module.exports = router;
