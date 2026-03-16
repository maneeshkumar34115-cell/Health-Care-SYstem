const mongoose = require('mongoose');

const insightSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  metrics: {
    sleep_hours: { type: Number },
    stress_level: { type: String, enum: ['Low', 'Medium', 'High'] },
    activity_minutes: { type: Number },
    steps: { type: Number }
  },
  ai_suggestions: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Insight', insightSchema);
