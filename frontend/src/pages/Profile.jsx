import { useAuth } from '../context/AuthContext';
import { User, LogOut, Settings, Key, FileText, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="animate-fade-in pb-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">My Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column - Profile Card & Actions */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm p-6 text-center group">
            <div className="w-24 h-24 mx-auto bg-primary-100 dark:bg-primary-900/50 rounded-full flex items-center justify-center mb-4 text-primary-600 dark:text-primary-400 group-hover:scale-105 transition-transform">
              <User className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">{user.name}</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6 font-medium">{user.email}</p>
            
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800/50 px-4 py-2 rounded-full font-bold text-sm mb-2 shadow-sm">
              <Activity className="w-4 h-4" />
              Health Score: {user.health_score || 85}/100
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden p-3">
            <button className="flex items-center w-full px-4 py-3 text-left text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-2xl transition-colors font-semibold">
              <Settings className="w-5 h-5 mr-3 text-slate-400" /> Account Settings
            </button>
            <button className="flex items-center w-full px-4 py-3 text-left text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-2xl transition-colors font-semibold">
              <Key className="w-5 h-5 mr-3 text-slate-400" /> Change Password
            </button>
            <div className="h-px bg-slate-100 dark:bg-slate-700 my-2 mx-4"></div>
            <button onClick={handleLogout} className="flex items-center w-full px-4 py-3 text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-2xl transition-colors font-bold mt-1">
              <LogOut className="w-5 h-5 mr-3" /> Log Out
            </button>
          </div>
        </div>

        {/* Right Column - Health Data */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm p-6 lg:p-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <div className="p-2 bg-primary-50 dark:bg-primary-900/30 rounded-xl">
                <FileText className="w-6 h-6 text-primary-600" />
              </div>
              Personal Details
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Age</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{user.age || '--'} <span className="text-sm font-medium text-slate-500">Yrs</span></p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Gender</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{user.gender || '--'}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Height</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{user.height || '--'} <span className="text-sm font-medium text-slate-500">cm</span></p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Weight</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{user.weight || '--'} <span className="text-sm font-medium text-slate-500">kg</span></p>
              </div>
            </div>
            
            <div className="border-t border-slate-100 dark:border-slate-700 pt-8">
              <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                  <AlertTriangle className="w-6 h-6 text-orange-500" />
                </div>
                Medical Profile
              </h4>
              
              <div className="space-y-6">
                <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Known Diseases / Conditions</p>
                  <div className="flex flex-wrap gap-2">
                    {user.known_diseases?.length > 0 ? user.known_diseases.map((d, i) => (
                      <span key={i} className="bg-white border border-slate-200 text-slate-700 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-300 px-4 py-1.5 rounded-xl text-sm font-semibold shadow-sm">{d}</span>
                    )) : <span className="text-slate-500 text-sm font-medium">None reported</span>}
                  </div>
                </div>
                
                <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Allergies</p>
                  <div className="flex flex-wrap gap-2">
                    {user.allergies?.length > 0 ? user.allergies.map((a, i) => (
                      <span key={i} className="bg-red-50 text-red-700 border border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800/50 px-4 py-1.5 rounded-xl text-sm font-semibold shadow-sm">{a}</span>
                    )) : <span className="text-slate-500 text-sm font-medium">None reported</span>}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
               <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-xl font-semibold transition-colors shadow-sm">
                 Edit Health Profile
               </button>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}

// Ensure Activity icon is imported
import { Activity } from 'lucide-react';
