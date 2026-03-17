const express = require('express');
const Insight = require('../models/Insight');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Auth middleware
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

// GET /api/insights — Fetch last 7 days of health data
router.get('/', auth, async (req, res) => {
  try {
    const insights = await Insight.find({ user: req.user.id })
      .sort({ date: -1 })
      .limit(7);
    res.json(insights.reverse());
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/insights/trends — Return weekly trend analysis
router.get('/trends', auth, async (req, res) => {
  try {
    const insights = await Insight.find({ user: req.user.id })
      .sort({ date: -1 })
      .limit(7);

    if (insights.length === 0) {
      return res.json({
        summary: 'No data yet. Start logging your daily metrics to get personalized trends!',
        avgSleep: 0,
        avgSteps: 0,
        avgActivity: 0,
        totalEntries: 0,
        sleepTrend: 'neutral',
        stepsTrend: 'neutral',
        activityTrend: 'neutral'
      });
    }

    const data = insights.reverse();
    const avgSleep = +(data.reduce((s, i) => s + (i.metrics.sleep_hours || 0), 0) / data.length).toFixed(1);
    const avgSteps = Math.round(data.reduce((s, i) => s + (i.metrics.steps || 0), 0) / data.length);
    const avgActivity = Math.round(data.reduce((s, i) => s + (i.metrics.activity_minutes || 0), 0) / data.length);

    // Compute trend direction (compare first half vs second half)
    const mid = Math.floor(data.length / 2);
    const firstHalf = data.slice(0, mid || 1);
    const secondHalf = data.slice(mid);

    const trendCalc = (arr, key) => {
      const avg = arr.reduce((s, i) => s + (i.metrics[key] || 0), 0) / arr.length;
      return avg;
    };

    const sleepTrend = trendCalc(secondHalf, 'sleep_hours') > trendCalc(firstHalf, 'sleep_hours') ? 'improving' : trendCalc(secondHalf, 'sleep_hours') < trendCalc(firstHalf, 'sleep_hours') ? 'declining' : 'stable';
    const stepsTrend = trendCalc(secondHalf, 'steps') > trendCalc(firstHalf, 'steps') ? 'improving' : trendCalc(secondHalf, 'steps') < trendCalc(firstHalf, 'steps') ? 'declining' : 'stable';
    const activityTrend = trendCalc(secondHalf, 'activity_minutes') > trendCalc(firstHalf, 'activity_minutes') ? 'improving' : trendCalc(secondHalf, 'activity_minutes') < trendCalc(firstHalf, 'activity_minutes') ? 'declining' : 'stable';

    // Generate trend summary
    let summary = `Over the past ${data.length} day(s), your average sleep is ${avgSleep} hrs, ${avgSteps} steps/day, and ${avgActivity} mins of activity.`;
    if (avgSleep < 7) summary += ' You should aim for more sleep.';
    if (avgSteps < 8000) summary += ' Try to increase your daily steps.';
    if (avgActivity >= 30) summary += ' Great job staying active!';

    res.json({
      summary,
      avgSleep,
      avgSteps,
      avgActivity,
      totalEntries: data.length,
      sleepTrend,
      stepsTrend,
      activityTrend
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/insights — Save daily health metrics + generate AI suggestions
router.post('/', auth, async (req, res) => {
  try {
    const { sleep_hours, stress_level, activity_minutes, steps } = req.body;
    const sleepNum = Number(sleep_hours);
    const stepsNum = Number(steps);
    const activityNum = Number(activity_minutes);

    // ===== Enhanced AI Suggestion Engine =====
    let suggestions = [];
    let healthScore = 100;

    // Sleep analysis
    if (sleepNum < 5) {
      suggestions.push("⚠️ Critical: You got very little sleep. Chronic sleep deprivation increases risk of heart disease and weakens immunity. Aim for 7-9 hours tonight.");
      healthScore -= 25;
    } else if (sleepNum < 7) {
      suggestions.push("😴 You need more sleep. Try setting a consistent bedtime, avoiding screens 1 hour before bed, and keeping your room dark and cool.");
      healthScore -= 15;
    } else if (sleepNum >= 9) {
      suggestions.push("💤 You're sleeping more than recommended. Oversleeping can indicate underlying issues. If persistent, consider consulting a doctor.");
      healthScore -= 5;
    } else {
      suggestions.push("✅ Great sleep duration! Keep maintaining your 7-9 hour sleep routine for optimal health.");
    }

    // Steps analysis
    if (stepsNum < 3000) {
      suggestions.push("🚶 Very low step count. Try a 20-minute walk after meals — even small increases make a big difference for cardiovascular health.");
      healthScore -= 20;
    } else if (stepsNum < 5000) {
      suggestions.push("👟 Your steps are below average. Try parking further away, taking stairs, or a short evening walk to get closer to 8,000+ steps.");
      healthScore -= 10;
    } else if (stepsNum < 8000) {
      suggestions.push("🏃 Decent step count! You're close to the 8,000 target. A 15-minute brisk walk would get you there.");
      healthScore -= 5;
    } else {
      suggestions.push("🎯 Excellent step count! You've hit the recommended daily target. Keep it up!");
    }

    // Activity analysis
    if (activityNum < 15) {
      suggestions.push("🏋️ Very low activity. WHO recommends at least 150 mins/week. Try 10-minute mini workouts throughout the day.");
      healthScore -= 15;
    } else if (activityNum < 30) {
      suggestions.push("💪 Good start on activity! Try to increase to 30+ minutes for maximum cardiovascular benefits.");
      healthScore -= 5;
    } else if (activityNum >= 60) {
      suggestions.push("🔥 Outstanding activity level! You're exceeding recommendations. Make sure to include rest days for recovery.");
    } else {
      suggestions.push("✅ Solid activity level! 30+ minutes of daily exercise greatly reduces disease risk.");
    }

    // Stress analysis
    if (stress_level === 'High') {
      suggestions.push("🧘 High stress detected. Try: 5 mins of deep breathing, a 10-min guided meditation, or a short walk in nature. If persistent, consider speaking with a professional.");
      healthScore -= 20;
    } else if (stress_level === 'Medium') {
      suggestions.push("😌 Moderate stress. Consider journaling, stretching, or listening to calming music to manage it before it escalates.");
      healthScore -= 10;
    } else {
      suggestions.push("🌿 Low stress — wonderful! Maintain this with regular breaks, hobbies, and social connections.");
    }

    // Overall assessment
    healthScore = Math.max(healthScore, 10);
    if (healthScore >= 80) {
      suggestions.unshift(`🏆 Health Score: ${healthScore}/100 — Excellent! Your metrics look great today.`);
    } else if (healthScore >= 60) {
      suggestions.unshift(`📊 Health Score: ${healthScore}/100 — Good, but there's room for improvement.`);
    } else {
      suggestions.unshift(`⚡ Health Score: ${healthScore}/100 — Needs attention. Focus on the areas highlighted below.`);
    }

    // Combined insight
    if (sleepNum < 7 && stepsNum < 5000) {
      suggestions.push("🔗 Combined Risk: Low sleep AND low activity significantly increases fatigue and health risks. Prioritize both tonight and tomorrow.");
    }
    if (stress_level === 'High' && sleepNum < 7) {
      suggestions.push("🔗 Combined Risk: High stress with poor sleep creates a negative cycle. Consider consulting a healthcare professional.");
    }

    const insight = new Insight({
      user: req.user.id,
      metrics: {
        sleep_hours: sleepNum,
        stress_level,
        activity_minutes: activityNum,
        steps: stepsNum
      },
      ai_suggestions: suggestions
    });

    await insight.save();
    res.json(insight);
  } catch (err) {
    console.error('Insight save error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
