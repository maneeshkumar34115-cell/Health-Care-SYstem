import { useState } from 'react';
import { Search, Pill, Filter, SlidersHorizontal } from 'lucide-react';
import MedicineCard from '../components/MedicineCard';

// ========== PERMANENT STATIC MEDICINE DATA ==========
const MEDICINES_DATA = [
  {
    id: 1,
    name: 'Paracetamol',
    mg: '500mg',
    company: 'Cipla',
    description: 'Effective for fever and mild pain relief. Widely recommended as a safe first-line treatment.',
    price: 25.50,
    mrp: 30.00,
    discount: '15% OFF',
    category: 'Pain Relief',
    image: '/medicines/paracetamol.png',
    rating: 4.8,
    inStock: true,
    deliveryInfo: '1-2 days',
  },
  {
    id: 2,
    name: 'Ibuprofen',
    mg: '400mg',
    company: 'Abbott',
    description: 'NSAID for pain and inflammation. Suitable for headaches, dental pain, and muscle aches.',
    price: 32.00,
    mrp: 40.00,
    discount: '20% OFF',
    category: 'Pain Relief',
    image: '/medicines/ibuprofen.png',
    rating: 4.6,
    inStock: true,
    deliveryInfo: '1-2 days',
  },
  {
    id: 3,
    name: 'Aspirin',
    mg: '75mg',
    company: 'Bayer',
    description: 'Pain reliever and blood thinner. Used for mild pain and to reduce the risk of heart attacks.',
    price: 22.50,
    mrp: 25.00,
    discount: '10% OFF',
    category: 'Pain Relief',
    image: '/medicines/aspirin.png',
    rating: 4.5,
    inStock: true,
    deliveryInfo: '2-3 days',
  },
  {
    id: 4,
    name: 'Diclofenac',
    mg: '50mg',
    company: 'Novartis',
    description: 'Muscle and joint pain relief. Powerful NSAID for arthritis and post-surgical pain.',
    price: 26.25,
    mrp: 35.00,
    discount: '25% OFF',
    category: 'Pain Relief',
    image: '/medicines/diclofenac.png',
    rating: 4.4,
    inStock: true,
    deliveryInfo: '1-2 days',
  },
  {
    id: 5,
    name: 'Cetirizine',
    mg: '10mg',
    company: 'Dr. Reddy\'s',
    description: 'Antihistamine for allergies, hay fever, hives, and itchy or watery eyes.',
    price: 18.00,
    mrp: 22.00,
    discount: '18% OFF',
    category: 'Allergy',
    image: '/medicines/cetirizine.png',
    rating: 4.7,
    inStock: true,
    deliveryInfo: '1-2 days',
  },
  {
    id: 6,
    name: 'Omeprazole',
    mg: '20mg',
    company: 'Sun Pharma',
    description: 'Proton pump inhibitor for acid reflux, GERD, and stomach ulcer treatment.',
    price: 45.00,
    mrp: 55.00,
    discount: '18% OFF',
    category: 'Digestive',
    image: '/medicines/omeprazole.png',
    rating: 4.6,
    inStock: true,
    deliveryInfo: '2-3 days',
  },
  {
    id: 7,
    name: 'Amoxicillin',
    mg: '250mg',
    company: 'GSK',
    description: 'Broad-spectrum antibiotic for bacterial infections. Requires prescription.',
    price: 65.00,
    mrp: 80.00,
    discount: '19% OFF',
    category: 'Antibiotic',
    image: '/medicines/amoxicillin.png',
    rating: 4.3,
    inStock: true,
    deliveryInfo: '1-2 days',
  },
  {
    id: 8,
    name: 'Vitamin D3',
    mg: '60000 IU',
    company: 'Healthvit',
    description: 'Weekly supplement for vitamin D deficiency. Supports bone health and immunity.',
    price: 120.00,
    mrp: 150.00,
    discount: '20% OFF',
    category: 'Vitamin',
    image: '/medicines/vitamin_d3.png',
    rating: 4.9,
    inStock: true,
    deliveryInfo: '1-2 days',
  },
];

const CATEGORIES = ['All', 'Pain Relief', 'Allergy', 'Digestive', 'Antibiotic', 'Vitamin'];

export default function Medicines() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter medicines by search + category
  const filtered = MEDICINES_DATA.filter((med) => {
    const matchesSearch =
      !search ||
      med.name.toLowerCase().includes(search.toLowerCase()) ||
      med.company.toLowerCase().includes(search.toLowerCase()) ||
      med.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === 'All' || med.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="animate-fade-in pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-primary-50 dark:bg-primary-900/30 rounded-xl">
              <Pill className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Pharmacy</h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                {filtered.length} medicines available
              </p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="flex bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-1 md:w-80"
        >
          <input
            type="text"
            placeholder="Search medicines..."
            className="bg-transparent border-none outline-none px-4 py-2 w-full text-sm dark:text-white placeholder-slate-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            type="submit"
            className="bg-primary-600 hover:bg-primary-700 text-white p-2 rounded-lg transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex overflow-x-auto gap-2 mb-8 pb-2 no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-primary-600 text-white shadow-md shadow-primary-200 dark:shadow-none scale-105'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Promo Banner */}
      <div className="bg-gradient-to-r from-primary-600 via-blue-600 to-indigo-600 rounded-2xl p-5 text-white shadow-lg mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-400/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-xl" />
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold mb-1">🎉 Flat 15-25% OFF on all medicines</h3>
            <p className="text-sm text-white/70">Free delivery on orders above ₹299 • No prescription needed for OTC</p>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-white/60">
            <div className="flex items-center gap-1.5">
              <Filter className="w-4 h-4" />
              <span className="text-xs font-medium">Genuine</span>
            </div>
            <div className="flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4" />
              <span className="text-xs font-medium">FDA Approved</span>
            </div>
          </div>
        </div>
      </div>

      {/* Medicine Cards Grid */}
      {filtered.length === 0 ? (
        <div className="text-center p-16 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
          <Pill className="w-14 h-14 text-slate-200 dark:text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-2">
            No medicines match your search
          </h3>
          <p className="text-slate-400 text-sm">
            Try searching by name, company, or category
          </p>
          <button
            onClick={() => { setSearch(''); setActiveCategory('All'); }}
            className="mt-4 px-5 py-2 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-xl font-medium text-sm hover:bg-primary-100 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((med) => (
            <MedicineCard key={med.id} medicine={med} />
          ))}
        </div>
      )}
    </div>
  );
}
