const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  photo_url: { type: String },
  specialization: { type: String, required: true }, 
  experience_years: { type: Number, required: true },
  rating: { type: Number, default: 4.5 },
  reviews_count: { type: Number, default: 0 },
  consultation_fee: { type: Number, required: true },
  available_slots: [{ 
    date: { type: String }, // e.g., '2026-03-20'
    times: [{ type: String }] // e.g., ['10:00 AM', '11:00 AM']
  }],
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);
