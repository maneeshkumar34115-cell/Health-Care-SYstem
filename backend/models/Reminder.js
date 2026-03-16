const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true }, 
  type: { type: String, enum: ['Medicine', 'Appointment', 'Water', 'Exercise', 'Skincare', 'Other'] },
  time: { type: String, required: true }, 
  frequency: { type: String, enum: ['Daily', 'Weekly', 'Once'], default: 'Daily' },
  is_active: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Reminder', reminderSchema);
