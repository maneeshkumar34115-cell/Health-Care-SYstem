import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Bell, Lock, Shield, Moon, Sun, Monitor, 
  Smartphone, User, LogOut, FileText, ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Settings() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState('system'); // light, dark, system

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error(err);
    }
  };

  const sections = [
    {
      title: 'Common',
      items: [
        { icon: <User className="w-5 h-5 text-slate-500" />, label: 'Profile Options', right: <ChevronRight className="w-4 h-4 text-slate-400" /> },
        { icon: <Bell className="w-5 h-5 text-slate-500" />, label: 'Notifications', right: <span className="bg-primary-100 text-primary-700 text-xs font-semibold px-2 py-1 rounded-full">3 Enabled</span> }
      ]
    },
    {
      title: 'Preferences',
      items: [
        { 
          icon: <Monitor className="w-5 h-5 text-slate-500" />, 
          label: 'Theme', 
          right: (
            <select 
              className="bg-slate-50 dark:bg-slate-800 border-none outline-none text-sm font-medium py-1 px-2 rounded-lg"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
            >
              <option value="system">System Default</option>
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
            </select>
          )
        },
        { icon: <Smartphone className="w-5 h-5 text-slate-500" />, label: 'Device Management', right: <ChevronRight className="w-4 h-4 text-slate-400" /> }
      ]
    },
    {
      title: 'Security & Privacy',
      items: [
        { icon: <Lock className="w-5 h-5 text-slate-500" />, label: 'Change Password', right: <ChevronRight className="w-4 h-4 text-slate-400" /> },
        { icon: <Shield className="w-5 h-5 text-slate-500" />, label: 'Data Privacy', right: <ChevronRight className="w-4 h-4 text-slate-400" /> },
        { icon: <FileText className="w-5 h-5 text-slate-500" />, label: 'Terms of Service', right: <ChevronRight className="w-4 h-4 text-slate-400" /> }
      ]
    }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your app preferences and account settings</p>
      </div>

      <div className="space-y-6">
        {sections.map((section, idx) => (
          <div key={idx}>
            <h2 className="text-sm font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-3 ml-1">
              {section.title}
            </h2>
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden">
              {section.items.map((item, itemIdx) => (
                <div 
                  key={itemIdx} 
                  className={`flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors ${
                    itemIdx !== section.items.length - 1 ? 'border-b border-slate-100 dark:border-slate-700' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span className="font-medium text-slate-800 dark:text-slate-200">{item.label}</span>
                  </div>
                  <div className="flex items-center">
                    {item.right}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-6">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/10 rounded-xl font-medium hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
        >
          <LogOut className="w-5 h-5" /> Sign Out
        </button>
        <p className="text-center text-xs text-slate-400 mt-4">
          Logged in as {user?.email}
        </p>
      </div>
    </div>
  );
}
