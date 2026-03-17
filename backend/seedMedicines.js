require('dotenv').config();
const mongoose = require('mongoose');
const Medicine = require('./models/Medicine');

const medicines = [
  {
    name: "Paracetamol",
    category: "Pain/Fever",
    description: "Used to treat mild to moderate pain and reduce fever. Effective for headaches, muscle aches, arthritis, backaches, toothaches, and colds.",
    dosage: "500 mg",
    price: 35,
    manufacturer: "GSK Pharmaceuticals",
    stock: 500,
    image: "https://images.unsplash.com/photo-1584308666744-24d5e165b4c6?auto=format&fit=crop&q=80&w=600",
    discount: 10
  },
  {
    name: "Ibuprofen",
    category: "Pain/Fever",
    description: "Nonsteroidal anti-inflammatory drug (NSAID) used for reducing fever and treating pain or inflammation.",
    dosage: "400 mg",
    price: 45,
    manufacturer: "Abbott Healthcare",
    stock: 300,
    image: "https://images.unsplash.com/photo-1550572017-edb2b1a2ed22?auto=format&fit=crop&q=80&w=600",
    discount: 15
  },
  {
    name: "Aspirin",
    category: "Heart/Pain",
    description: "Used to reduce pain, fever, or inflammation. Sometimes used to treat or prevent heart attacks, strokes, and chest pain.",
    dosage: "75 mg",
    price: 25,
    manufacturer: "Bayer",
    stock: 450,
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=600",
    discount: 5
  },
  {
    name: "Cefixime",
    category: "Antibiotics",
    description: "Cephalosporin antibiotic used to treat many different types of infections caused by bacteria.",
    dosage: "200 mg",
    price: 120,
    manufacturer: "Cipla Ltd",
    stock: 150,
    image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&q=80&w=600",
    discount: 20
  },
  {
    name: "Ofloxacin",
    category: "Antibiotics",
    description: "Fluoroquinolone antibiotic that fights bacteria in the body. Used to treat various bacterial infections.",
    dosage: "200 mg",
    price: 85,
    manufacturer: "Sun Pharma",
    stock: 200,
    image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&q=80&w=600",
    discount: 0
  },
  {
    name: "Cetirizine",
    category: "Allergy",
    description: "Antihistamine used to relieve allergy symptoms such as watery eyes, runny nose, itching eyes/nose, and sneezing.",
    dosage: "10 mg",
    price: 40,
    manufacturer: "Dr. Reddy's",
    stock: 350,
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=600",
    discount: 12
  },
  {
    name: "Amoxicillin",
    category: "Antibiotics",
    description: "Penicillin antibiotic used to treat many different types of infection caused by bacteria, such as tonsillitis, bronchitis, pneumonia.",
    dosage: "500 mg",
    price: 90,
    manufacturer: "Mankind Pharma",
    stock: 250,
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=600",
    discount: 0
  },
  {
    name: "Omeprazole",
    category: "Stomach/Acidity",
    description: "Proton pump inhibitor that decreases the amount of acid produced in the stomach. Used for GERD and other acid-related conditions.",
    dosage: "20 mg",
    price: 60,
    manufacturer: "Torrent Pharma",
    stock: 400,
    image: "https://images.unsplash.com/photo-1584308666744-24d5e165b4c6?auto=format&fit=crop&q=80&w=600",
    discount: 25
  }
];

const seedMedicines = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/healthcare_app');
    console.log("Connected to local Medical DB");
    
    // Clear existing
    await Medicine.deleteMany({});
    console.log("Cleared old medicines");

    // Insert new
    await Medicine.insertMany(medicines);
    console.log(`Successfully seeded ${medicines.length} medicines`);
    
    process.exit(0);
  } catch (err) {
    console.error("Error seeding medicines:", err);
    process.exit(1);
  }
};

seedMedicines();
