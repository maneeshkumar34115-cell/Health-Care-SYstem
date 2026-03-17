const express = require('express');
const Medicine = require('../models/Medicine');

const router = express.Router();

// Force reseed endpoint for manual triggering
router.post('/force-seed', async (req, res) => {
  try {
    await Medicine.deleteMany({});
    // Use the same medicines array as in seedMedicines
    const medicines = [
      { name: "Paracetamol", category: "Pain Relief", description: "Effective for fever and mild to moderate pain relief.", dosage: "500mg", price: 30, manufacturer: "Cipla", stock: 200, image: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Paracetamol-sample.jpg", discount: 15 },
      { name: "Ibuprofen", category: "Pain Relief", description: "NSAID for pain, fever, and inflammation.", dosage: "400mg", price: 40, manufacturer: "Abbott", stock: 150, image: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Ibuprofen_200mg_tablets.jpg", discount: 20 },
      { name: "Aspirin", category: "Pain Relief", description: "Pain reliever and anti-inflammatory.", dosage: "75mg", price: 25, manufacturer: "Bayer", stock: 100, image: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Aspirin_tablets.jpg", discount: 10 },
      { name: "Diclofenac", category: "Pain Relief", description: "For arthritis and musculoskeletal pain.", dosage: "50mg", price: 35, manufacturer: "Novartis", stock: 80, image: "https://www.netmeds.com/images/product-v1/600x600/15513/diclofenac_50mg_tablet_10s_0_1.jpg", discount: 25 },
      { name: "Naproxen", category: "Pain Relief", description: "Long-acting NSAID for pain and inflammation.", dosage: "250mg", price: 45, manufacturer: "Pfizer", stock: 120, image: "https://www.1mg.com/medicines/naproxen-250mg-tablet-142993-1.jpg", discount: 18 },
      { name: "Crocin", category: "Pain Relief", description: "Paracetamol-based fever and pain reliever.", dosage: "650mg", price: 50, manufacturer: "GSK", stock: 300, image: "https://www.netmeds.com/images/product-v1/600x600/15513/crocin_advance_tablet_20s_0_1.jpg", discount: 12 },
      { name: "Dolo 650", category: "Pain Relief", description: "High-dose paracetamol for severe pain.", dosage: "650mg", price: 55, manufacturer: "Micro Labs", stock: 250, image: "https://www.netmeds.com/images/product-v1/600x600/15513/dolo_650mg_tablet_15s_0_1.jpg", discount: 22 },
      { name: "Disprin", category: "Pain Relief", description: "Aspirin-based pain reliever.", dosage: "325mg", price: 20, manufacturer: "Reckitt Benckiser", stock: 180, image: "https://www.netmeds.com/images/product-v1/600x600/15513/disprin_tablet_10s_0_1.jpg", discount: 5 },
      // ...add more medicines as needed (copy from your seedMedicines array)...
    ];
    await Medicine.insertMany(medicines);
    res.json({ message: 'Medicines reseeded successfully', count: medicines.length });
  } catch (error) {
    res.status(500).json({ error: 'Failed to reseed medicines', details: error.message });
  }
});

// GET /api/medicines - fetch all medicines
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

// GET /api/medicines/search?q= - search medicines
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);
    
    const medicines = await Medicine.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ]
    });
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Seed medicines
const seedMedicines = async () => {
  try {
    const count = await Medicine.countDocuments();
    if (count > 0) return; // Already seeded

    const medicines = [
      // Pain Relief
      { name: "Paracetamol", category: "Pain Relief", description: "Effective for fever and mild to moderate pain relief.", dosage: "500mg", price: 30, manufacturer: "Cipla", stock: 200, image: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Paracetamol-sample.jpg", discount: 15 },
      { name: "Ibuprofen", category: "Pain Relief", description: "NSAID for pain, fever, and inflammation.", dosage: "400mg", price: 40, manufacturer: "Abbott", stock: 150, image: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Ibuprofen_200mg_tablets.jpg", discount: 20 },
      { name: "Aspirin", category: "Pain Relief", description: "Pain reliever and anti-inflammatory.", dosage: "75mg", price: 25, manufacturer: "Bayer", stock: 100, image: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Aspirin_tablets.jpg", discount: 10 },
      { name: "Diclofenac", category: "Pain Relief", description: "For arthritis and musculoskeletal pain.", dosage: "50mg", price: 35, manufacturer: "Novartis", stock: 80, image: "https://www.netmeds.com/images/product-v1/600x600/15513/diclofenac_50mg_tablet_10s_0_1.jpg", discount: 25 },
      { name: "Naproxen", category: "Pain Relief", description: "Long-acting NSAID for pain and inflammation.", dosage: "250mg", price: 45, manufacturer: "Pfizer", stock: 120, image: "https://www.1mg.com/medicines/naproxen-250mg-tablet-142993-1.jpg", discount: 18 },
      { name: "Crocin", category: "Pain Relief", description: "Paracetamol-based fever and pain reliever.", dosage: "650mg", price: 50, manufacturer: "GSK", stock: 300, image: "https://www.netmeds.com/images/product-v1/600x600/15513/crocin_advance_tablet_20s_0_1.jpg", discount: 12 },
      { name: "Dolo 650", category: "Pain Relief", description: "High-dose paracetamol for severe pain.", dosage: "650mg", price: 55, manufacturer: "Micro Labs", stock: 250, image: "https://www.netmeds.com/images/product-v1/600x600/15513/dolo_650mg_tablet_15s_0_1.jpg", discount: 22 },
      { name: "Disprin", category: "Pain Relief", description: "Aspirin-based pain reliever.", dosage: "325mg", price: 20, manufacturer: "Reckitt Benckiser", stock: 180, image: "https://www.netmeds.com/images/product-v1/600x600/15513/disprin_tablet_10s_0_1.jpg", discount: 5 },

      // Antibiotics
      { name: "Amoxicillin", category: "Antibiotics", description: "Broad-spectrum antibiotic for bacterial infections.", dosage: "500mg", price: 110, manufacturer: "Cipla", stock: 90, image: "https://via.placeholder.com/300x200?text=Amoxicillin", discount: 15 },
      { name: "Azithromycin", category: "Antibiotics", description: "Macrolide antibiotic for respiratory infections.", dosage: "500mg", price: 120, manufacturer: "Pfizer", stock: 70, image: "https://via.placeholder.com/300x200?text=Azithromycin", discount: 20 },
      { name: "Ciprofloxacin", category: "Antibiotics", description: "Fluoroquinolone for urinary tract infections.", dosage: "500mg", price: 85, manufacturer: "Bayer", stock: 60, image: "https://via.placeholder.com/300x200?text=Ciprofloxacin", discount: 10 },
      { name: "Doxycycline", category: "Antibiotics", description: "Tetracycline for acne and infections.", dosage: "100mg", price: 95, manufacturer: "Sun Pharma", stock: 50, image: "https://via.placeholder.com/300x200?text=Doxycycline", discount: 25 },
      { name: "Cefixime", category: "Antibiotics", description: "Cephalosporin for ear and throat infections.", dosage: "200mg", price: 140, manufacturer: "Ranbaxy", stock: 40, image: "https://via.placeholder.com/300x200?text=Cefixime", discount: 18 },
      { name: "Ofloxacin", category: "Antibiotics", description: "For eye and ear infections.", dosage: "200mg", price: 75, manufacturer: "Cipla", stock: 80, image: "https://via.placeholder.com/300x200?text=Ofloxacin", discount: 12 },

      // Allergy
      { name: "Cetirizine", category: "Allergy", description: "Antihistamine for allergy symptoms.", dosage: "10mg", price: 25, manufacturer: "Dr. Reddy's", stock: 200, image: "https://via.placeholder.com/300x200?text=Cetirizine", discount: 15 },
      { name: "Loratadine", category: "Allergy", description: "Non-drowsy antihistamine.", dosage: "10mg", price: 30, manufacturer: "Schering-Plough", stock: 150, image: "https://via.placeholder.com/300x200?text=Loratadine", discount: 20 },
      { name: "Fexofenadine", category: "Allergy", description: "For hay fever and allergies.", dosage: "180mg", price: 45, manufacturer: "Sanofi", stock: 100, image: "https://via.placeholder.com/300x200?text=Fexofenadine", discount: 10 },
      { name: "Benadryl", category: "Allergy", description: "Diphenhydramine for allergies and colds.", dosage: "25mg", price: 35, manufacturer: "Johnson & Johnson", stock: 120, image: "https://via.placeholder.com/300x200?text=Benadryl", discount: 25 },

      // Vitamins & Supplements
      { name: "Vitamin D3", category: "Vitamins & Supplements", description: "Supports bone health and immunity.", dosage: "60,000 IU", price: 150, manufacturer: "Sun Pharma", stock: 300, image: "https://via.placeholder.com/300x200?text=Vitamin+D3", discount: 30 },
      { name: "Vitamin B12", category: "Vitamins & Supplements", description: "For energy and nerve health.", dosage: "1000mcg", price: 120, manufacturer: "Cipla", stock: 250, image: "https://via.placeholder.com/300x200?text=Vitamin+B12", discount: 25 },
      { name: "Multivitamin", category: "Vitamins & Supplements", description: "Complete daily nutrition supplement.", dosage: "1 tablet", price: 200, manufacturer: "Bayer", stock: 400, image: "https://via.placeholder.com/300x200?text=Multivitamin", discount: 35 },
      { name: "Calcium Tablets", category: "Vitamins & Supplements", description: "For bone strength and calcium deficiency.", dosage: "500mg", price: 80, manufacturer: "GSK", stock: 180, image: "https://via.placeholder.com/300x200?text=Calcium+Tablets", discount: 20 },
      { name: "Protein Powder", category: "Vitamins & Supplements", description: "Whey protein for muscle building.", dosage: "25g scoop", price: 2500, manufacturer: "Optimum Nutrition", stock: 50, image: "https://via.placeholder.com/300x200?text=Protein+Powder", discount: 40 },
      { name: "Protinex", category: "Vitamins & Supplements", description: "Nutritional supplement for all ages.", dosage: "30g", price: 450, manufacturer: "Pfizer", stock: 100, image: "https://via.placeholder.com/300x200?text=Protinex", discount: 15 },
      { name: "Revital", category: "Vitamins & Supplements", description: "Multivitamin with ginseng.", dosage: "1 capsule", price: 180, manufacturer: "Ranbaxy", stock: 150, image: "https://via.placeholder.com/300x200?text=Revital", discount: 22 },
      { name: "Supradyn", category: "Vitamins & Supplements", description: "Energy and immunity booster.", dosage: "1 tablet", price: 160, manufacturer: "Bayer", stock: 200, image: "https://via.placeholder.com/300x200?text=Supradyn", discount: 18 },
      { name: "Zincovit", category: "Vitamins & Supplements", description: "Multivitamin with zinc.", dosage: "1 tablet", price: 140, manufacturer: "Apex Laboratories", stock: 120, image: "https://via.placeholder.com/300x200?text=Zincovit", discount: 28 },

      // Digestive Health
      { name: "Digene", category: "Digestive Health", description: "Antacid for acidity and indigestion.", dosage: "170mg", price: 40, manufacturer: "Abbott", stock: 300, image: "https://via.placeholder.com/300x200?text=Digene", discount: 15 },
      { name: "Gelusil", category: "Digestive Health", description: "Fast relief from acidity.", dosage: "1 tablet", price: 35, manufacturer: "Pfizer", stock: 250, image: "https://via.placeholder.com/300x200?text=Gelusil", discount: 20 },
      { name: "Pantoprazole", category: "Digestive Health", description: "Proton pump inhibitor for acid reflux.", dosage: "40mg", price: 90, manufacturer: "Sun Pharma", stock: 100, image: "https://via.placeholder.com/300x200?text=Pantoprazole", discount: 10 },
      { name: "Ranitidine", category: "Digestive Health", description: "H2 blocker for ulcers.", dosage: "150mg", price: 25, manufacturer: "GSK", stock: 150, image: "https://via.placeholder.com/300x200?text=Ranitidine", discount: 25 },

      // Diabetes
      { name: "Metformin", category: "Diabetes", description: "Oral diabetes medicine.", dosage: "500mg", price: 60, manufacturer: "Sun Pharma", stock: 200, image: "https://via.placeholder.com/300x200?text=Metformin", discount: 18 },
      { name: "Glimepiride", category: "Diabetes", description: "Sulfonylurea for type 2 diabetes.", dosage: "2mg", price: 45, manufacturer: "Sanofi", stock: 80, image: "https://via.placeholder.com/300x200?text=Glimepiride", discount: 12 },
      { name: "Insulin", category: "Diabetes", description: "Human insulin for diabetes management.", dosage: "100 IU/ml", price: 800, manufacturer: "Novo Nordisk", stock: 30, image: "https://via.placeholder.com/300x200?text=Insulin", discount: 5 },

      // Blood Pressure
      { name: "Amlodipine", category: "Blood Pressure", description: "Calcium channel blocker for hypertension.", dosage: "5mg", price: 50, manufacturer: "Pfizer", stock: 120, image: "https://via.placeholder.com/300x200?text=Amlodipine", discount: 22 },
      { name: "Losartan", category: "Blood Pressure", description: "ARB for high blood pressure.", dosage: "50mg", price: 70, manufacturer: "Merck", stock: 100, image: "https://via.placeholder.com/300x200?text=Losartan", discount: 15 },
      { name: "Enalapril", category: "Blood Pressure", description: "ACE inhibitor for hypertension.", dosage: "10mg", price: 55, manufacturer: "Dr. Reddy's", stock: 90, image: "https://via.placeholder.com/300x200?text=Enalapril", discount: 20 },

      // Others
      { name: "ORS", category: "Electrolyte", description: "Oral rehydration solution.", dosage: "1 packet", price: 15, manufacturer: "Cipla", stock: 500, image: "https://via.placeholder.com/300x200?text=ORS", discount: 30 },
      { name: "Betadine", category: "Antiseptic", description: "Antiseptic solution for wounds.", dosage: "10%", price: 120, manufacturer: "Win-Medicare", stock: 150, image: "https://via.placeholder.com/300x200?text=Betadine", discount: 25 },
      { name: "Dettol", category: "Antiseptic", description: "Antiseptic liquid.", dosage: "4.8%", price: 180, manufacturer: "Reckitt Benckiser", stock: 200, image: "https://via.placeholder.com/300x200?text=Dettol", discount: 35 }
    ];

    await Medicine.insertMany(medicines);
    console.log('Medicines seeded successfully');
  } catch (error) {
    console.error('Error seeding medicines:', error);
  }
};

seedMedicines();

module.exports = router;
