import { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, Moon, Zap, Footprints, Sparkles, Plus } from 'lucide-react';

export default function Insights() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLog, setShowLog] = useState(false);
  const [formData, setFormData] = useState({ sleep_hours: 8, stress_level: 'Low', activity_minutes: 30, steps: 6000 });

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/insights', { withCredentials: true });
      setInsights(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLog = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/insights', formData, { withCredentials: true });
      fetchInsights();
      setShowLog(false);
    } catch (err) {
      console.error(err);
    }
  };

  const chartData = insights.map(i => ({
    date: new Date(i.date).toLocaleDateString('en-US', { weekday: 'short' }),
    sleep: i.metrics.sleep_hours,
    steps: i.metrics.steps,
    activity: i.metrics.activity_minutes
  }));

  const latest = insights[insights.length - 1]?.metrics || { sleep_hours: 0, steps: 0, activity_minutes: 0, stress_level: 'None' };
  const latestSuggestions = insights[insights.length - 1]?.ai_suggestions || ["Log your daily metrics to receive AI health suggestions."];

  return (
    <div className="animate-fade-in pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Health Insights</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Track your daily wellness and receive AI suggestions.</p>
        </div>
        <button onClick={() => setShowLog(!showLog)} className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors flex items-center shadow-sm">
          <Plus className="w-5 h-5 mr-2" /> Log Metrics
        </button>
      </div>

      {showLog && (
        <form onSubmit={handleLog} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm mb-8 animate-slide-up grid grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          <div><label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Sleep (hrs)</label><input type="number" required className="input-field w-full" value={formData.sleep_hours} onChange={e => setFormData({...formData, sleep_hours: e.target.value})} /></div>
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Stress</label>
            <select className="input-field w-full" value={formData.stress_level} onChange={e => setFormData({...formData, stress_level: e.target.value})}>
              <option>Low</option><option>Medium</option><option>High</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Activity (mins)</label><input type="number" required className="input-field w-full" value={formData.activity_minutes} onChange={e => setFormData({...formData, activity_minutes: e.target.value})} /></div>
          <div><label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Steps</label><input type="number" required className="input-field w-full" value={formData.steps} onChange={e => setFormData({...formData, steps: e.target.value})} /></div>
          <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-medium md:col-span-2 lg:col-span-1 shadow-sm">Save Log</button>
        </form>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <MetricCard icon={<Moon />} color="text-indigo-500" bg="bg-indigo-50" title="Sleep" value={`${latest.sleep_hours} hrs`} />
        <MetricCard icon={<Zap />} color="text-orange-500" bg="bg-orange-50" title="Stress" value={latest.stress_level} />
        <MetricCard icon={<Activity />} color="text-emerald-500" bg="bg-emerald-50" title="Activity" value={`${latest.activity_minutes} mins`} />
        <MetricCard icon={<Footprints />} color="text-sky-500" bg="bg-sky-50" title="Steps" value={latest.steps} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h3 className="font-bold text-lg mb-6 text-slate-900 dark:text-white">Sleep & Activity Trends</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} />
                  <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} textAnchor="start" tick={{fill: '#64748b', fontSize: 12}} dx={10} />
                  <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                  <Line yAxisId="left" type="monotone" dataKey="sleep" name="Sleep (hrs)" stroke="#6366f1" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                  <Line yAxisId="right" type="monotone" dataKey="activity" name="Activity (mins)" stroke="#10b981" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h3 className="font-bold text-lg mb-6 text-slate-900 dark:text-white">Daily Steps</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} />
                  <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                  <Bar dataKey="steps" name="Steps" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-primary-600 to-indigo-700 p-6 rounded-3xl shadow-md text-white h-full">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-yellow-300" />
              <h3 className="font-bold text-xl">AI Wellness Plan</h3>
            </div>
            <div className="space-y-4">
              {latestSuggestions.map((sug, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20 text-sm leading-relaxed shadow-sm">
                  {sug}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon, color, bg, title, value }) {
  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-4 hover:-translate-y-1 transition-transform cursor-default">
      <div className={`p-4 rounded-2xl ${bg} dark:bg-slate-700/50`}>
        <div className={color}>{icon}</div>
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
}
