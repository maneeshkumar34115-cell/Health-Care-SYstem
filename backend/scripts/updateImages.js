const mongoose = require('mongoose');
require('dotenv').config();

const imageMap = {
  'Paracetamol': '/public/images/medicines/paracetamol.png',
  'Ibuprofen': '/public/images/medicines/ibuprofen.png',
  'Aspirin': '/public/images/medicines/aspirin.png',
  'Diclofenac': '/public/images/medicines/diclofenac.png',
  'Naproxen': '/public/images/medicines/naproxen.png',
  'Crocin': '/public/images/medicines/crocin.png',
  'Dolo 650': '/public/images/medicines/dolo650.png',
  'Disprin': '/public/images/medicines/aspirin.png',
  'Amoxicillin': '/public/images/medicines/amoxicillin.png',
  'Azithromycin': '/public/images/medicines/azithromycin.png',
  'Ciprofloxacin': '/public/images/medicines/amoxicillin.png',
  'Doxycycline': '/public/images/medicines/amoxicillin.png',
  'Cefixime': '/public/images/medicines/cefixime.png',
  'Ofloxacin': '/public/images/medicines/cefixime.png',
  'Cetirizine': '/public/images/medicines/cetirizine.png',
  'Loratadine': '/public/images/medicines/cetirizine.png',
  'Fexofenadine': '/public/images/medicines/cetirizine.png',
  'Benadryl': '/public/images/medicines/cetirizine.png',
  'Vitamin D3': '/public/images/medicines/vitamin_d3.png',
  'Vitamin B12': '/public/images/medicines/vitamin_d3.png',
  'Multivitamin': '/public/images/medicines/vitamin_d3.png',
  'Calcium Tablets': '/public/images/medicines/vitamin_d3.png',
  'Protein Powder': '/public/images/medicines/vitamin_d3.png',
  'Protinex': '/public/images/medicines/vitamin_d3.png',
  'Revital': '/public/images/medicines/vitamin_d3.png',
  'Supradyn': '/public/images/medicines/vitamin_d3.png',
  'Zincovit': '/public/images/medicines/vitamin_d3.png',
  'Digene': '/public/images/medicines/omeprazole.png',
  'Gelusil': '/public/images/medicines/omeprazole.png',
  'Pantoprazole': '/public/images/medicines/omeprazole.png',
  'Ranitidine': '/public/images/medicines/omeprazole.png',
  'Metformin': '/public/images/medicines/metformin.png',
  'Glimepiride': '/public/images/medicines/metformin.png',
  'Insulin': '/public/images/medicines/metformin.png',
  'Amlodipine': '/public/images/medicines/metformin.png',
  'Losartan': '/public/images/medicines/metformin.png',
  'Enalapril': '/public/images/medicines/metformin.png',
  'ORS': '/public/images/medicines/generic.png',
  'Betadine': '/public/images/medicines/generic.png',
  'Dettol': '/public/images/medicines/generic.png',
};

async function updateImages() {
  await mongoose.connect(process.env.MONGO_URI);
  const Medicine = require('../models/Medicine');
  
  let updated = 0;
  for (const [name, imagePath] of Object.entries(imageMap)) {
    const result = await Medicine.findOneAndUpdate(
      { name },
      { image: imagePath }
    );
    if (result) {
      updated++;
      console.log(`Updated: ${name} -> ${imagePath}`);
    }
  }

  console.log(`\nDone! Updated ${updated} medicines.`);
  process.exit(0);
}

updateImages().catch(err => { console.error(err); process.exit(1); });
