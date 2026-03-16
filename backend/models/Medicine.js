const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  dosage: { type: String, required: true },
  price: { type: Number, required: true },
  manufacturer: { type: String, required: true },
  stock: { type: Number, default: 100 },
  image: { type: String, default: 'https://via.placeholder.com/300x200?text=Medicine' },
  discount: { type: Number, default: 0 } // percentage
}, { timestamps: true });

module.exports = mongoose.model('Medicine', medicineSchema);
