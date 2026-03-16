import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, ShoppingCart } from 'lucide-react';

export default function Medicines() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async (searchTerm = search) => {
    try {
      setLoading(true);
      const url = `http://localhost:5000/api/medicines?` + new URLSearchParams({
        ...(searchTerm && { q: searchTerm })
      });
      const res = await axios.get(url);
      setMedicines(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    // Debounce search
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      fetchMedicines(value);
    }, 300);
  };

  let searchTimeout;

  return (
    <div className="animate-fade-in pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Pharmacy</h1>
          <p className="text-slate-600 dark:text-slate-400">Order medicines and health products online.</p>
        </div>
        
        <form className="flex bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-1 md:w-80">
          <input 
            type="text" 
            placeholder="Search medicines..." 
            className="bg-transparent border-none outline-none px-4 py-2 w-full text-sm dark:text-white"
            value={search} onChange={handleSearchChange}
          />
          <button type="submit" className="bg-primary-600 hover:bg-primary-700 text-white p-2 rounded-lg transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center p-12">
          <div className="w-8 h-8 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div>
        </div>
      ) : medicines.length === 0 ? (
        <div className="text-center p-12 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
          <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">No medicines found</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {medicines.map(med => (
            <div key={med._id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="relative">
                <img 
                  src={med.image} 
                  alt={med.name} 
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {med.discount > 0 && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    Up to {med.discount}% off
                  </div>
                )}
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-700/90 px-2 py-1 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {med.category}
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 line-clamp-2">
                  {med.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                  {med.dosage} • {med.manufacturer}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                  {med.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <div className="text-lg font-bold text-slate-900 dark:text-white">
                      ₹{med.price - Math.round(med.price * med.discount / 100)}
                    </div>
                    {med.discount > 0 && (
                      <div className="text-sm text-slate-500 line-through">
                        ₹{med.price}
                      </div>
                    )}
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors text-sm">
                    <ShoppingCart className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
