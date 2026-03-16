const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['Skincare', 'Haircare', 'Fitness', 'Nutrition', 'Mental health', 'Home remedies'] },
  benefits: [{ type: String }],
  usage_guide: [{ type: String }], 
  image_url: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Article', articleSchema);
