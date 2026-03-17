const axios = require('axios');
const mongoose = require('mongoose');
require('dotenv').config();

async function triggerImageGen() {
  await mongoose.connect(process.env.MONGO_URI);
  const Medicine = require('../models/Medicine');
  const paracetamol = await Medicine.findOne({ name: 'Paracetamol' });
  
  if (paracetamol) {
    console.log(`Triggering AI generation for: ${paracetamol._id}`);
    try {
      const res = await axios.post(`http://localhost:5000/api/medicines/generate-image/${paracetamol._id}`);
      console.log('Result:', res.data);
    } catch (err) {
      console.error('Failed request', err.message);
    }
  }
  process.exit(0);
}

triggerImageGen();
