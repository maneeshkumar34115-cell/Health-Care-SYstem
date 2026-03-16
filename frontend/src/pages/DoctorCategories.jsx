import { useNavigate } from 'react-router-dom';
import { Pill, Activity, UserPlus, Heart, Smile } from 'lucide-react';

const CATEGORIES = [
  { 
    name: 'General Physician', 
    icon: <UserPlus className="w-8 h-8 text-blue-600 dark:text-blue-400" />, 
    color: 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/40',
    iconBg: 'bg-white dark:bg-slate-800',
    borderColor: 'border-blue-200 dark:border-blue-800/50',
    description: 'Consult experienced doctors for common health issues.'
  },
  { 
    name: 'Skin & Hair', 
    icon: <Smile className="w-8 h-8 text-pink-600 dark:text-pink-400" />, 
    color: 'bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-900/40',
    iconBg: 'bg-white dark:bg-slate-800',
    borderColor: 'border-pink-200 dark:border-pink-800/50',
    description: 'Get treatment for skin care, hair loss, and dermatology issues.'
  },
  { 
    name: "Women's Health", 
    icon: <Heart className="w-8 h-8 text-rose-600 dark:text-rose-400" />, 
    color: 'bg-gradient-to-br from-rose-50 to-rose-100 dark:from-rose-900/20 dark:to-rose-900/40',
    iconBg: 'bg-white dark:bg-slate-800',
    borderColor: 'border-rose-200 dark:border-rose-800/50',
    description: 'Specialized care for women\'s health and wellness.'
  },
  { 
    name: 'Dental Care', 
    icon: <div className="text-3xl text-sky-500 font-bold leading-none flex items-center justify-center">🦷</div>, 
    color: 'bg-gradient-to-br from-sky-50 to-sky-100 dark:from-sky-900/20 dark:to-sky-900/40',
    iconBg: 'bg-white dark:bg-slate-800',
    borderColor: 'border-sky-200 dark:border-sky-800/50',
    description: 'Dental checkups, cleaning, and oral health treatment.'
  },
  { 
    name: 'Child Specialist', 
    icon: <div className="text-3xl font-bold leading-none flex items-center justify-center">👶</div>, 
    color: 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/30',
    iconBg: 'bg-white dark:bg-slate-800',
    borderColor: 'border-yellow-200 dark:border-orange-800/50',
    description: 'Pediatric care for infants, children, and teenagers.'
  },
  { 
    name: 'Cardiologist', 
    icon: <Heart className="w-8 h-8 text-red-600 dark:text-red-400" fill="currentColor" fillOpacity={0.2} strokeWidth={2} />, 
    color: 'bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-900/40',
    iconBg: 'bg-white dark:bg-slate-800',
    borderColor: 'border-red-200 dark:border-red-800/50',
    description: 'Expert care for heart-related conditions.'
  },
  { 
    name: 'Neurologist', 
    icon: <Activity className="w-8 h-8 text-purple-600 dark:text-purple-400" />, 
    color: 'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-900/40',
    iconBg: 'bg-white dark:bg-slate-800',
    borderColor: 'border-purple-200 dark:border-purple-800/50',
    description: 'Diagnosis and treatment of brain and nervous system disorders.'
  },
  { 
    name: 'Mental Wellness', 
    icon: <div className="text-3xl font-bold leading-none flex items-center justify-center">🧠</div>, 
    color: 'bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-900/40',
    iconBg: 'bg-white dark:bg-slate-800',
    borderColor: 'border-emerald-200 dark:border-emerald-800/50',
    description: 'Counseling and support for mental health.'
  },
];

export default function DoctorCategories() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in max-w-7xl mx-auto pb-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 flex items-center">
          <div className="w-2 h-8 bg-blue-500 rounded-full mr-3"></div>
          Find Doctors
        </h1>
        <p className="text-slate-600 dark:text-slate-400 ml-5 text-lg">Select a specialized category to view experienced doctors.</p>
      </div>
      
      {/* Wide Rectangular Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
        {CATEGORIES.map((cat, idx) => (
          <div 
            key={idx} 
            onClick={() => navigate(`/doctors?category=${encodeURIComponent(cat.name)}`)}
            className={`
              ${cat.color} border border-transparent ${cat.borderColor}
              p-6 rounded-3xl cursor-pointer 
              shadow-sm hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-black/20 
              transition-all duration-300 ease-in-out hover:-translate-y-1.5 
              group flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left
            `}
            style={{ animationDelay: `${idx * 0.05}s` }}
          >
            {/* Icon Block */}
            <div className={`
              ${cat.iconBg} w-20 h-20 rounded-2xl flex-shrink-0 
              flex items-center justify-center 
              shadow-sm mb-4 sm:mb-0 sm:mr-6
              group-hover:scale-105 group-hover:rotate-3 
              transition-all duration-300 ease-out border border-white/50 dark:border-slate-700/50
            `}>
              {cat.icon}
            </div>
            
            {/* Text Content */}
            <div className="flex-1 flex flex-col justify-center h-full">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                {cat.name}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {cat.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
