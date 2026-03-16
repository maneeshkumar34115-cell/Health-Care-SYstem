const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: { type: Number },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  height: { type: Number }, // in cm
  weight: { type: Number }, // in kg
  known_diseases: [{ type: String }],
  allergies: [{ type: String }],
  lifestyle: {
    sleep_hours: { type: Number },
    exercise_frequency: { type: String }, // e.g. "Rarely", "Weekly", "Daily"
    stress_level: { type: String, enum: ['Low', 'Medium', 'High'] }
  },
  health_score: { type: Number, default: 80 }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
