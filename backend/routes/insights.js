const express = require('express');
const Insight = require('../models/Insight');
const jwt = require('jsonwebtoken');

const router = express.Router();

const auth = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ error: 'Unauthorized' });
  }
};

router.get('/', auth, async (req, res) => {
  try {
    const insights = await Insight.find({ user: req.user.id }).sort({ date: -1 }).limit(7);
    res.json(insights.reverse());
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { sleep_hours, stress_level, activity_minutes, steps } = req.body;
    
    // Simple AI heuristic for suggestions
    let suggestions = [];
    if (sleep_hours < 7) suggestions.push("Aim for at least 7-8 hours of sleep. Try reading before bed.");
    if (stress_level === 'High') suggestions.push("Your stress is high. Consider 10 mins of mindfulness meditation or deep breathing.");
    if (steps < 5000) suggestions.push("Try taking a 20-minute walk to hit your daily step goal.");
    if (activity_minutes < 20) suggestions.push("Consider doing some light stretching or yoga today.");
    
    if (suggestions.length === 0) suggestions.push("Great job! Keep maintaining your healthy lifestyle. Drink plenty of water.");

    const insight = new Insight({
      user: req.user.id,
      metrics: { sleep_hours, stress_level, activity_minutes, steps },
      ai_suggestions: suggestions
    });
    
    await insight.save();
    res.json(insight);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
