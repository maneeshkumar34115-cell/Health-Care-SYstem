import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, ArrowLeft, ChevronRight, Droplets, Zap, Wind, FlaskConical, 
  HeartPulse, TestTubes, Beaker, Syringe, Microscope, ShieldCheck, 
  Clock, MapPin, Star, BadgeCheck
} from 'lucide-react';

const featuredTests = [
  { id: 1, name: 'Blood Glucose', subtitle: 'Fasting & PP', price: 199, icon: Droplets, color: 'from-rose-500 to-pink-600', bgLight: 'bg-rose-50', textColor: 'text-rose-600' },
  { id: 2, name: 'Folate (B9)', subtitle: 'Serum Level', price: 499, icon: Beaker, color: 'from-emerald-500 to-teal-600', bgLight: 'bg-emerald-50', textColor: 'text-emerald-600' },
  { id: 3, name: 'Calcium Blood', subtitle: 'Total & Ionized', price: 349, icon: FlaskConical, color: 'from-amber-500 to-orange-600', bgLight: 'bg-amber-50', textColor: 'text-amber-600' },
  { id: 4, name: 'hCG Test', subtitle: 'Beta Quantitative', price: 599, icon: ShieldCheck, color: 'from-violet-500 to-purple-600', bgLight: 'bg-violet-50', textColor: 'text-violet-600' },
  { id: 5, name: 'Thyroid (TSH)', subtitle: 'T3, T4, TSH', price: 449, icon: Zap, color: 'from-sky-500 to-blue-600', bgLight: 'bg-sky-50', textColor: 'text-sky-600' },
  { id: 6, name: 'Vitamin D', subtitle: '25-OH Level', price: 699, icon: Syringe, color: 'from-yellow-500 to-amber-600', bgLight: 'bg-yellow-50', textColor: 'text-yellow-600' },
];

const testCategories = [
  { id: 1, name: 'Complete Blood Count (CBC)', description: 'RBC, WBC, Platelets & Hemoglobin analysis', tests: 14, icon: Droplets, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20' },
  { id: 2, name: 'Electrolytes & Metabolites', description: 'Sodium, Potassium, Chloride, Bicarbonate', tests: 8, icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  { id: 3, name: 'Arterial Blood Gas (ABG)', description: 'pH, pO2, pCO2, HCO3 & Oxygen saturation', tests: 6, icon: Wind, color: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20' },
  { id: 4, name: 'Enzymes & Proteins', description: 'ALT, AST, ALP, Albumin, Total Protein', tests: 12, icon: FlaskConical, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  { id: 5, name: 'Cardiac Profile', description: 'Troponin, CK-MB, BNP, Lipid Profile', tests: 10, icon: HeartPulse, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' },
  { id: 6, name: 'Thyroid Function', description: 'TSH, Free T3, Free T4, Thyroglobulin', tests: 7, icon: TestTubes, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
  { id: 7, name: 'Kidney Function (KFT)', description: 'Creatinine, BUN, Uric Acid, eGFR', tests: 9, icon: Beaker, color: 'text-teal-600', bg: 'bg-teal-50 dark:bg-teal-900/20' },
  { id: 8, name: 'Liver Function (LFT)', description: 'Bilirubin, SGOT, SGPT, GGT, Alkaline Phosphatase', tests: 11, icon: Microscope, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20' },
];

const healthPackages = [
  { id: 1, name: 'HealthNova Basic', tests: 45, price: 999, originalPrice: 2499, includes: ['CBC', 'Thyroid', 'Lipid Profile', 'Blood Sugar'], badge: 'Most Popular' },
  { id: 2, name: 'HealthNova Premium', tests: 78, price: 1999, originalPrice: 4999, includes: ['Full Body Checkup', 'Cardiac Profile', 'Vitamin Panel', 'Liver & Kidney'], badge: 'Best Value' },
  { id: 3, name: 'HealthNova Women', tests: 62, price: 1499, originalPrice: 3499, includes: ['Hormonal Panel', 'Thyroid', 'Iron Studies', 'Bone Health'], badge: 'For Her' },
];

export default function LabTests() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="animate-fade-in pb-10 space-y-8">
      
      {/* Page Header with Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Link to="/" className="inline-flex items-center text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-3 group">
            <ArrowLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Medical Lab Tests</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Book tests with free home sample collection</p>
        </div>
        <div className="flex items-center bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 px-4 py-3 md:w-96 transition-shadow focus-within:shadow-md focus-within:border-blue-300">
          <Search className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search for tests, packages, or categories..."
            className="bg-transparent border-none outline-none w-full text-sm text-slate-700 dark:text-slate-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Trust Badges */}
      <div className="flex flex-wrap gap-4 md:gap-8">
        {[
          { icon: MapPin, text: 'Home Collection', sub: 'Free Pickup' },
          { icon: Clock, text: 'Reports in', sub: '6-12 Hours' },
          { icon: BadgeCheck, text: 'NABL Accredited', sub: 'Certified Labs' },
          { icon: Star, text: '4.9 Rating', sub: '50K+ Reviews' }
        ].map((badge, i) => (
          <div key={i} className="flex items-center gap-2.5 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-2.5 shadow-sm">
            <badge.icon className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-white leading-tight">{badge.text}</p>
              <p className="text-[11px] text-slate-400">{badge.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Commonly Booked Tests - Horizontal Scroll */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
            <div className="w-2 h-6 bg-indigo-500 rounded-full mr-3"></div>
            Commonly Booked Tests
          </h2>
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center group transition-colors">
            View All <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {featuredTests.map(test => {
            const Icon = test.icon;
            return (
              <div key={test.id} className="min-w-[180px] snap-start flex-shrink-0 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group overflow-hidden">
                {/* Gradient top accent */}
                <div className={`h-1.5 bg-gradient-to-r ${test.color}`}></div>
                
                <div className="p-5 flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-2xl ${test.bgLight} dark:bg-slate-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 ${test.textColor} dark:text-white`} />
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-white text-sm mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{test.name}</h3>
                  <p className="text-xs text-slate-400 mb-3">{test.subtitle}</p>
                  <div className="text-lg font-black text-slate-900 dark:text-white">
                    <span className="text-xs font-medium text-slate-400 mr-0.5">₹</span>{test.price}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Health Packages */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
            <div className="w-2 h-6 bg-teal-500 rounded-full mr-3"></div>
            Health Packages
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {healthPackages.map(pkg => (
            <div key={pkg.id} className="relative bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group">
              {/* Package badge */}
              <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                {pkg.badge}
              </div>
              
              <div className="p-6">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-1">{pkg.name}</h3>
                <p className="text-sm text-slate-400 mb-4">{pkg.tests} Tests Included</p>
                
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">₹{pkg.price}</span>
                  <span className="text-sm text-slate-400 line-through">₹{pkg.originalPrice}</span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full">
                    {Math.round((1 - pkg.price / pkg.originalPrice) * 100)}% OFF
                  </span>
                </div>

                <div className="space-y-2 mb-5">
                  {pkg.includes.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <BadgeCheck className="w-4 h-4 text-teal-500 flex-shrink-0" /> {item}
                    </div>
                  ))}
                </div>

                <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Test Categories */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
            <div className="w-2 h-6 bg-rose-500 rounded-full mr-3"></div>
            Test Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testCategories.map(cat => {
            const Icon = cat.icon;
            return (
              <div key={cat.id} className="flex items-center gap-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group">
                <div className={`w-14 h-14 rounded-2xl ${cat.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${cat.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-800 dark:text-white mb-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{cat.name}</h3>
                  <p className="text-sm text-slate-400 line-clamp-1">{cat.description}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2.5 py-1 rounded-full">{cat.tests} tests</span>
                  <ChevronRight className="w-5 h-5 text-slate-300 dark:text-slate-600 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
