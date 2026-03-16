const mongoose = require('mongoose');

const healthRecordSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String },
  record_type: { type: String, enum: ['Consultation', 'Lab Report', 'Prescription', 'Symptom Log'], required: true },
  file_url: { type: String }, // For PDF/Image uploads
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('HealthRecord', healthRecordSchema);
