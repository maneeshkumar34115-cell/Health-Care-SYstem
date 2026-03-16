const express = require('express');
const Doctor = require('../models/Doctor');

const router = express.Router();

// Get all doctors, optional category filter
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    let query = {};
    if (category) {
      query.specialization = category;
    }
    const doctors = await Doctor.find(query);
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single doctor
router.get('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Seed Dummy Data
router.post('/seed', async (req, res) => {
  try {
    const dummyDoctors = [
      { name: "Dr. Arvind Ramesh", specialization: "General Physician", experience_years: 15, rating: 4.8, consultation_fee: 500 },
      { name: "Dr. Priya Sharma", specialization: "Skin & Hair", experience_years: 8, rating: 4.6, consultation_fee: 700 },
      { name: "Dr. Sneha Patil", specialization: "Women's Health", experience_years: 12, rating: 4.9, consultation_fee: 600 },
      { name: "Dr. Rohan Desai", specialization: "Dental Care", experience_years: 10, rating: 4.7, consultation_fee: 400 },
      { name: "Dr. Vikram Singh", specialization: "Cardiologist", experience_years: 20, rating: 4.9, consultation_fee: 1200 },
      { name: "Dr. Anjali Verma", specialization: "Child Specialist", experience_years: 14, rating: 4.8, consultation_fee: 800 },
      { name: "Dr. Sameer Khan", specialization: "Neurologist", experience_years: 22, rating: 4.9, consultation_fee: 1500 },
      { name: "Dr. Neha Gupta", specialization: "Mental Wellness", experience_years: 6, rating: 4.5, consultation_fee: 900 },
      { name: "Dr. Manoj Kumar", specialization: "Orthopedic", experience_years: 18, rating: 4.7, consultation_fee: 1000 },
    ];
    await Doctor.deleteMany({});
    await Doctor.insertMany(dummyDoctors);
    res.json({ message: 'Dummy doctors seeded successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to seed dummy doctors' });
  }
});

module.exports = router;
