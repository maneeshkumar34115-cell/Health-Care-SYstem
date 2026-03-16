import { useState, useEffect } from 'react';
import axios from 'axios';
import { Pill, Droplet, Activity, Calendar, Sparkles, Plus, Bell, Trash2 } from 'lucide-react';

const ICON_MAP = {
  'Medicine': <Pill className="w-5 h-5 text-orange-500" />,
  'Water': <Droplet className="w-5 h-5 text-blue-500" />,
  'Exercise': <Activity className="w-5 h-5 text-green-500" />,
  'Appointment': <Calendar className="w-5 h-5 text-purple-500" />,
  'Skincare': <Sparkles className="w-5 h-5 text-pink-500" />,
  'Other': <Bell className="w-5 h-5 text-slate-500" />
};

export default function Reminders() {
  const [reminders, setReminders] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: '', type: 'Medicine', time: '', frequency: 'Daily'
  });

  useEffect(() => {
    fetchReminders();
  }, []);

  const fetchReminders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/reminders', { withCredentials: true });
      // Sort to put appointments from latest bookings at the top
      const sorted = res.data.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      setReminders(sorted);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/reminders', formData, { withCredentials: true });
      fetchReminders();
      setIsAdding(false);
      setFormData({ title: '', type: 'Medicine', time: '', frequency: 'Daily' });
    } catch (err) {
      console.error(err);
    }
  };

  const toggleActive = async (id, currentStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/reminders/${id}`, { is_active: !currentStatus }, { withCredentials: true });
      fetchReminders();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/reminders/${id}`, { withCredentials: true });
      fetchReminders();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="animate-fade-in pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Smart Reminders</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Manage your daily habits and medications.</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors flex items-center shadow-sm"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Reminder
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAdd} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm mb-8 animate-slide-up grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Title</label>
            <input required type="text" className="input-field w-full" placeholder="e.g. Vitamin D" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Type</label>
            <select className="input-field w-full" value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })}>
              {Object.keys(ICON_MAP).map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Time</label>
            <input required type="time" className="input-field w-full" value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} />
          </div>
          <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl transition-colors font-medium">Save</button>
        </form>
      )}

      {loading ? (
        <div className="flex justify-center p-12"><div className="w-8 h-8 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div></div>
      ) : reminders.length === 0 ? (
        <div className="text-center p-12 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
          <Bell className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">No reminders yet</h3>
          <p className="text-slate-500 mt-2">Click 'Add Reminder' to set up your schedule.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reminders.map(rem => (
            <div key={rem._id} className={`bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm p-6 transition-all ${!rem.is_active && 'opacity-60'}`}>
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-2xl ${rem.type === 'Appointment' ? 'bg-purple-50 dark:bg-purple-900/30' : 'bg-slate-50 dark:bg-slate-900'}`}>
                    {ICON_MAP[rem.type]}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-tight">{rem.title}</h3>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{rem.type}</p>
                  </div>
                </div>
                <button onClick={() => handleDelete(rem._id)} className="text-slate-300 hover:text-red-500 transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700 pt-4 mt-4">
                <div>
                  <div className="text-xl font-bold text-slate-800 dark:text-slate-200">
                    {rem.type === 'Appointment' ? rem.time : rem.time}
                  </div>
                  <div className={`text-xs font-semibold uppercase tracking-wider ${rem.type === 'Appointment' ? 'text-purple-600' : 'text-primary-600'}`}>
                    {rem.type === 'Appointment' ? `Date: ${rem.frequency}` : rem.frequency}
                  </div>
                </div>
                
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={rem.is_active} onChange={() => toggleActive(rem._id, rem.is_active)} />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-primary-600"></div>
                </label>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
