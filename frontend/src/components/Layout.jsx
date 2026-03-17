import { NavLink, Outlet } from 'react-router-dom';
import { Home, Stethoscope, Search, Calendar, Bell, Menu, User, Settings, Pill, Activity, BookOpen, MessageSquare, TestTubes } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      {/* Sidebar Desktop */}
      <aside className={`hidden mx-auto md:flex flex-col w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-6 shadow-sm z-20`}>
        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-xl">
            <Stethoscope className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <span className="text-xl font-bold text-slate-800 dark:text-white">HealthNova</span>
        </div>
        
        <nav className="flex-1 space-y-1">
          <NavItem to="/" icon={<Home className="w-5 h-5" />} label="Dashboard" />
          <NavItem to="/find-doctors" icon={<Search className="w-5 h-5" />} label="Find Doctors" />
          <NavItem to="/appointments" icon={<Calendar className="w-5 h-5" />} label="Appointments" />
          <NavItem to="/medicines" icon={<Pill className="w-5 h-5" />} label="Medicines" />
          <NavItem to="/lab-tests" icon={<TestTubes className="w-5 h-5" />} label="Lab Tests" />
          <NavItem to="/insights" icon={<Activity className="w-5 h-5" />} label="Health Insights" />
          <NavItem to="/articles" icon={<BookOpen className="w-5 h-5" />} label="Articles" />
          <NavItem to="/chat" icon={<MessageSquare className="w-5 h-5" />} label="AI Assistant" />
        </nav>
        
        <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-auto">
          <NavItem to="/settings" icon={<Settings className="w-5 h-5" />} label="Settings" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 flex border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md items-center justify-between px-4 md:px-8 z-10 sticky top-0">
          <div className="flex items-center">
            <button className="md:hidden text-slate-500 mr-4" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800 rounded-full px-4 py-2 w-96">
              <Search className="w-4 h-4 text-slate-400 mr-2" />
              <input 
                type="text" 
                placeholder="Search doctors, medicines, articles..." 
                className="bg-transparent border-none outline-none w-full text-sm text-slate-700 dark:text-slate-200"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-slate-950"></span>
            </button>
            <NavLink to="/profile" className="flex items-center gap-2 cursor-pointer p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900 border border-primary-200 dark:border-primary-800 flex items-center justify-center">
                <User className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              </div>
            </NavLink>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8 relative">
          <div className="max-w-6xl mx-auto w-full">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ to, icon, label }) {
  return (
    <NavLink 
      to={to}
      className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 ${
        isActive 
          ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-400 font-medium' 
          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
      }`}
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}
