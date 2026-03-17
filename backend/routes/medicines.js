const express = require('express');
const Medicine = require('../models/Medicine');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Configure multer for persistent local storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'public/images/medicines';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Helper to get image path/URL from user provided working links
const getImagePath = (name) => {
  const n = name?.toLowerCase() || '';
  if (n.includes('paracetamol')) return 'https://5.imimg.com/data5/SELLER/Default/2021/1/BN/QA/EV/119250031/paracetamol-tablets-500x500.jpg';
  if (n.includes('ibuprofen')) return 'https://www.netmeds.com/images/product-v1/600x600/ibuprofen_400mg_tablet_10s_0.jpg';
  if (n.includes('aspirin')) return 'https://www.netmeds.com/images/product-v1/600x600/aspirin_75mg_tablet_14s_0.jpg';
  if (n.includes('diclofenac')) return 'https://www.netmeds.com/images/product-v1/600x600/diclofenac_sodium_tablets_50mg_10s_0.jpg';
  if (n.includes('naproxen')) return 'https://www.netmeds.com/images/product-v1/600x600/naproxen_250mg_tablet_10s_0.jpg';
  if (n.includes('crocin')) return 'https://www.netmeds.com/images/product-v1/600x600/crocin_650mg_tablet_15s_0.jpg';
  if (n.includes('dolo 650')) return 'https://www.netmeds.com/images/product-v1/600x600/dolo_650mg_tablet_15s_0.jpg';
  if (n.includes('disprin')) return 'https://www.netmeds.com/images/product-v1/600x600/disprin_tablet_10s_0.jpg';
  
  // Generic fallback for others
  return 'https://cdn-icons-png.flaticon.com/512/4320/4320371.png';
};

// Upload image endpoint
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });
    const imageUrl = `/public/images/medicines/${req.file.filename}`;
    res.json({ message: 'Image uploaded successfully', imageUrl });
  } catch (error) {
    res.status(500).json({ error: 'Upload failed', details: error.message });
  }
});

// Force reseed endpoint
router.post('/force-seed', async (req, res) => {
  try {
    await Medicine.deleteMany({});
    const baseMedicines = [
      { name: "Paracetamol", category: "Pain Relief", description: "Effective for fever and mild to moderate pain relief.", dosage: "500mg", price: 30, manufacturer: "Cipla", stock: 200, discount: 15 },
      { name: "Ibuprofen", category: "Pain Relief", description: "NSAID for pain, fever, and inflammation.", dosage: "400mg", price: 40, manufacturer: "Abbott", stock: 150, discount: 20 },
      { name: "Aspirin", category: "Pain Relief", description: "Pain reliever and anti-inflammatory.", dosage: "75mg", price: 25, manufacturer: "Bayer", stock: 100, discount: 10 },
      { name: "Diclofenac", category: "Pain Relief", description: "For arthritis and musculoskeletal pain.", dosage: "50mg", price: 35, manufacturer: "Novartis", stock: 80, discount: 25 },
      { name: "Naproxen", category: "Pain Relief", description: "Long-acting NSAID for pain and inflammation.", dosage: "250mg", price: 45, manufacturer: "Pfizer", stock: 120, discount: 18 },
      { name: "Crocin", category: "Pain Relief", description: "Paracetamol-based fever and pain reliever.", dosage: "650mg", price: 50, manufacturer: "GSK", stock: 300, discount: 12 },
      { name: "Dolo 650", category: "Pain Relief", description: "High-dose paracetamol for severe pain.", dosage: "650mg", price: 55, manufacturer: "Micro Labs", stock: 250, discount: 22 },
      { name: "Disprin", category: "Pain Relief", description: "Aspirin-based pain reliever.", dosage: "325mg", price: 20, manufacturer: "Reckitt Benckiser", stock: 180, discount: 5 },
      { name: "Amoxicillin", category: "Antibiotics", description: "Broad-spectrum antibiotic for bacterial infections.", dosage: "500mg", price: 110, manufacturer: "Cipla", stock: 90, discount: 15 },
      { name: "Azithromycin", category: "Antibiotics", description: "Macrolide antibiotic for respiratory infections.", dosage: "500mg", price: 120, manufacturer: "Pfizer", stock: 70, discount: 20 },
      { name: "Vitamin D3", category: "Vitamins & Supplements", description: "Supports bone health and immunity.", dosage: "60,000 IU", price: 150, manufacturer: "Sun Pharma", stock: 300, discount: 30 },
      { name: "Digene", category: "Digestive Health", description: "Antacid for acidity and indigestion.", dosage: "170mg", price: 40, manufacturer: "Abbott", stock: 300, discount: 15 },
      { name: "Cetirizine", category: "Allergy", description: "Antihistamine for allergy symptoms.", dosage: "10mg", price: 25, manufacturer: "Dr. Reddy's", stock: 200, discount: 15 },
      { name: "Metformin", category: "Diabetes", description: "Oral diabetes medicine.", dosage: "500mg", price: 60, manufacturer: "Sun Pharma", stock: 200, discount: 18 },
      { name: "Amlodipine", category: "Blood Pressure", description: "Calcium channel blocker for hypertension.", dosage: "5mg", price: 50, manufacturer: "Pfizer", stock: 120, discount: 22 },
      { name: "Betadine", category: "Antiseptic", description: "Antiseptic solution for wounds.", dosage: "10%", price: 120, manufacturer: "Win-Medicare", stock: 150, discount: 25 }
    ];

    const medicines = baseMedicines.map(m => {
      const img = getImagePath(m.name);
      return {
        ...m,
        image: img,
        image_url: img
      };
    });

    await Medicine.insertMany(medicines);
    res.json({ message: 'Medicines reseeded successfully', count: medicines.length });
  } catch (error) {
    res.status(500).json({ error: 'Failed to reseed medicines', details: error.message });
  }
});

// GET /api/medicines
router.get('/', async (req, res) => {
  try {
    const { q } = req.query;
    let query = {};
    if (q) {
      query = {
        $or: [
          { name: { $regex: q, $options: 'i' } },
          { category: { $regex: q, $options: 'i' } },
          { description: { $regex: q, $options: 'i' } }
        ]
      };
    }
    const medicines = await Medicine.find(query);
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
