import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Star, Clock, MapPin, Search } from 'lucide-react';

export default function DoctorListing() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get('category') || '';

  useEffect(() => {
    fetchDoctors();
  }, [category]);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const url = category 
        ? `http://localhost:5000/api/doctors?category=${encodeURIComponent(category)}`
        : `http://localhost:5000/api/doctors`;
      const res = await axios.get(url);
      setDoctors(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {category ? `${category} Specialists` : 'All Doctors'}
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Book appointments with the best doctors.
          </p>
        </div>
        
        <div className="flex bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-1">
          <input 
            type="text" 
            placeholder="Search doctor name..." 
            className="bg-transparent border-none outline-none px-4 py-2 w-full md:w-64 text-sm dark:text-white"
          />
          <button className="bg-primary-600 hover:bg-primary-700 text-white p-2 rounded-lg transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center p-12">
          <div className="w-8 h-8 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div>
        </div>
      ) : doctors.length === 0 ? (
        <div className="text-center p-12 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">No doctors found</h3>
          <p className="text-slate-500 mt-2">Try selecting a different category.</p>
          <button 
            onClick={() => navigate('/find-doctors')}
            className="mt-4 px-6 py-2 bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 rounded-xl font-medium"
          >
            View All Categories
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {doctors.map(doc => (
            <div key={doc._id} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg transition-all flex flex-col sm:flex-row gap-6">
              
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-slate-100 dark:bg-slate-700 flex-shrink-0 flex items-center justify-center overflow-hidden">
                <div className="text-5xl">👨‍⚕️</div>
              </div>
              
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{doc.name}</h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium">{doc.specialization}</p>
                  </div>
                  <div className="flex items-center bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-lg">
                    <Star className="w-4 h-4 text-yellow-500 mr-1" fill="currentColor" />
                    <span className="font-bold text-slate-700 dark:text-yellow-500 text-sm">{doc.rating}</span>
                  </div>
                </div>
                
                <div className="space-y-2 mt-2 text-sm text-slate-600 dark:text-slate-400 flex-1">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    {doc.experience_years} Years Experience
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    Available Online & In-Clinic
                  </div>
                </div>
                
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-700 pt-4">
                  <div className="text-lg font-bold text-slate-900 dark:text-white">
                    ₹{doc.consultation_fee}
                  </div>
                  <button className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-xl transition-colors text-sm shadow-sm">
                    Book Appointment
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
