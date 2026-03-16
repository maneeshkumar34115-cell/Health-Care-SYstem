import { Calendar, Stethoscope, Pill, HeartPulse, ChevronRight, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="animate-fade-in space-y-6 max-w-7xl mx-auto pb-10">
      
      {/* Modern Health Summary Card */}
      <div className="relative overflow-hidden bg-gradient-to-r from-teal-500 to-blue-600 rounded-3xl p-8 shadow-lg animate-slide-up text-white">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-20 w-32 h-32 bg-teal-300 opacity-20 rounded-full blur-xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">
              Good Morning, Rahul! 👋
            </h1>
            <p className="text-teal-50 text-lg flex items-center">
              Your overall health score is 
              <span className="inline-flex items-center bg-white/20 px-3 py-1 rounded-full text-white font-bold ml-3 shadow-sm backdrop-blur-sm border border-white/30">
                <Activity className="w-4 h-4 mr-1 text-teal-200" /> Excellent (92)
              </span>
            </p>
          </div>
          
          <div className="hidden md:flex flex-shrink-0 items-center justify-center bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 shadow-inner">
            <HeartPulse className="w-16 h-16 text-white" strokeWidth={1.5} />
          </div>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="pt-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
            <div className="w-2 h-6 bg-blue-500 rounded-full mr-3"></div>
            Quick Actions
          </h2>
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center group transition-colors">
            See all
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <ActionCard 
            to="/appointments"
            icon={<Stethoscope className="w-7 h-7 text-blue-600 dark:text-blue-400" />} 
            title="Book Appointment"
            description="Consult top doctors online or remotely"
            bgColor="bg-white dark:bg-slate-800" 
            iconBgColor="bg-blue-50 dark:bg-blue-900/30"
          />
          <ActionCard 
            to="/medicines"
            icon={<Pill className="w-7 h-7 text-teal-600 dark:text-teal-400" />} 
            title="Order Medicines"
            description="Get prescribed medicines quickly"
            bgColor="bg-white dark:bg-slate-800" 
            iconBgColor="bg-teal-50 dark:bg-teal-900/30"
          />
          <ActionCard 
            to="/lab-tests"
            icon={<Activity className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />} 
            title="Lab Tests"
            description="Book home sample collection tests"
            bgColor="bg-white dark:bg-slate-800" 
            iconBgColor="bg-indigo-50 dark:bg-indigo-900/30"
          />
          <ActionCard 
            to="/reminders"
            icon={<Calendar className="w-7 h-7 text-sky-600 dark:text-sky-400" />} 
            title="Reminders"
            description="Manage your pills and health schedule"
            bgColor="bg-white dark:bg-slate-800" 
            iconBgColor="bg-sky-50 dark:bg-sky-900/30"
          />
        </div>
      </div>

    </div>
  );
}

function ActionCard({ to, icon, title, description, bgColor, iconBgColor }) {
  return (
    <Link to={to} className={`
      ${bgColor} rounded-2xl p-6 
      border border-slate-100 dark:border-slate-700
      shadow-sm hover:shadow-xl hover:shadow-blue-500/5 
      cursor-pointer group
      transition-all duration-300 ease-in-out hover:-translate-y-1.5
      flex flex-col h-full
    `}>
      <div className={`
        ${iconBgColor} w-14 h-14 rounded-2xl 
        flex items-center justify-center mb-5
        group-hover:scale-110 group-hover:rotate-3 
        transition-all duration-300 ease-out shadow-sm
      `}>
        {icon}
      </div>
      <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
        {title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-grow">
        {description}
      </p>
    </Link>
  );
}
