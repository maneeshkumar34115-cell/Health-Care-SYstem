import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, AreaChart, Area
} from 'recharts';
import {
  Activity, Moon, Zap, Footprints, Sparkles, Plus, X,
  TrendingUp, TrendingDown, Minus, ArrowRight, Brain,
  HeartPulse, Target, AlertTriangle
} from 'lucide-react';

export default function Insights() {
  const [insights, setInsights] = useState([]);
  const [trends, setTrends] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    sleep_hours: 7,
    stress_level: 'Low',
    activity_minutes: 30,
    steps: 6000
  });

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [insRes, trendRes] = await Promise.all([
        axios.get('/api/insights', { withCredentials: true }),
        axios.get('/api/insights/trends', { withCredentials: true })
      ]);
      setInsights(insRes.data);
      setTrends(trendRes.data);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLog = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.post('/api/insights', {
        sleep_hours: Number(formData.sleep_hours),
        stress_level: formData.stress_level,
        activity_minutes: Number(formData.activity_minutes),
        steps: Number(formData.steps)
      }, { withCredentials: true });
      await fetchAll();
      setShowModal(false);
      setFormData({ sleep_hours: 7, stress_level: 'Low', activity_minutes: 30, steps: 6000 });
    } catch (err) {
      console.error('Save error:', err);
    } finally {
      setSaving(false);
    }
  };

  // Transform data for charts
  const chartData = insights.map(i => ({
    date: new Date(i.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
    shortDate: new Date(i.date).toLocaleDateString('en-US', { weekday: 'short' }),
    sleep: i.metrics.sleep_hours,
    steps: i.metrics.steps,
    activity: i.metrics.activity_minutes,
    stress: i.metrics.stress_level === 'High' ? 3 : i.metrics.stress_level === 'Medium' ? 2 : 1
  }));

  // Get latest metrics (or defaults)
  const latest = insights.length > 0
    ? insights[insights.length - 1].metrics
    : { sleep_hours: 0, steps: 0, activity_minutes: 0, stress_level: 'None' };

  const latestSuggestions = insights.length > 0
    ? insights[insights.length - 1].ai_suggestions
    : ['Log your daily metrics to receive personalized AI health suggestions.'];

  // Trend icon helper
  const TrendIcon = ({ trend }) => {
    if (trend === 'improving') return <TrendingUp className="w-4 h-4 text-emerald-500" />;
    if (trend === 'declining') return <TrendingDown className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-slate-400" />;
  };

  // Stress display helper
  const stressColor = (level) => {
    if (level === 'High') return 'text-red-500';
    if (level === 'Medium') return 'text-amber-500';
    return 'text-emerald-500';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin mx-auto mb-4"></div>
          <p className="text-slate-500">Loading your health data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in pb-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Health Insights</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Track your daily wellness and receive AI-powered suggestions.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-all flex items-center shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-5 h-5 mr-2" /> Log Today's Metrics
        </button>
      </div>

      {/* Trends Summary Banner */}
      {trends && trends.totalEntries > 0 && (
        <div className="bg-gradient-to-r from-teal-500 to-blue-600 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-5 h-5 text-teal-200" />
            <span className="font-bold text-sm uppercase tracking-wide text-teal-100">Weekly Trend Analysis</span>
          </div>
          <p className="text-white/90 text-sm leading-relaxed">{trends.summary}</p>
          <div className="flex gap-6 mt-3">
            <div className="flex items-center gap-1.5">
              <TrendIcon trend={trends.sleepTrend} />
              <span className="text-xs text-white/70">Sleep: {trends.avgSleep}h avg</span>
            </div>
            <div className="flex items-center gap-1.5">
              <TrendIcon trend={trends.stepsTrend} />
              <span className="text-xs text-white/70">Steps: {trends.avgSteps} avg</span>
            </div>
            <div className="flex items-center gap-1.5">
              <TrendIcon trend={trends.activityTrend} />
              <span className="text-xs text-white/70">Activity: {trends.avgActivity}m avg</span>
            </div>
          </div>
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          icon={<Moon />}
          color="text-indigo-500"
          bg="bg-indigo-50"
          title="Sleep"
          value={latest.sleep_hours > 0 ? `${latest.sleep_hours} hrs` : '—'}
          status={latest.sleep_hours >= 7 ? 'good' : latest.sleep_hours >= 5 ? 'warn' : latest.sleep_hours > 0 ? 'bad' : 'none'}
        />
        <MetricCard
          icon={<Zap />}
          color={stressColor(latest.stress_level)}
          bg="bg-orange-50"
          title="Stress"
          value={latest.stress_level !== 'None' ? latest.stress_level : '—'}
          status={latest.stress_level === 'Low' ? 'good' : latest.stress_level === 'Medium' ? 'warn' : latest.stress_level === 'High' ? 'bad' : 'none'}
        />
        <MetricCard
          icon={<Activity />}
          color="text-emerald-500"
          bg="bg-emerald-50"
          title="Activity"
          value={latest.activity_minutes > 0 ? `${latest.activity_minutes} mins` : '—'}
          status={latest.activity_minutes >= 30 ? 'good' : latest.activity_minutes >= 15 ? 'warn' : latest.activity_minutes > 0 ? 'bad' : 'none'}
        />
        <MetricCard
          icon={<Footprints />}
          color="text-sky-500"
          bg="bg-sky-50"
          title="Steps"
          value={latest.steps > 0 ? latest.steps.toLocaleString() : '—'}
          status={latest.steps >= 8000 ? 'good' : latest.steps >= 5000 ? 'warn' : latest.steps > 0 ? 'bad' : 'none'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Sleep & Activity Trend */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h3 className="font-bold text-lg mb-1 text-slate-900 dark:text-white">Sleep & Activity Trends</h3>
            <p className="text-sm text-slate-400 mb-5">Last 7 days</p>
            {chartData.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="sleepGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="actGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="shortDate" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                    <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dx={-10} />
                    <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dx={10} />
                    <Tooltip
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.1)', fontSize: '13px' }}
                      labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
                    />
                    <Area yAxisId="left" type="monotone" dataKey="sleep" name="Sleep (hrs)" stroke="#6366f1" strokeWidth={3} fill="url(#sleepGrad)" dot={{ r: 5, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 7 }} />
                    <Area yAxisId="right" type="monotone" dataKey="activity" name="Activity (mins)" stroke="#10b981" strokeWidth={3} fill="url(#actGrad)" dot={{ r: 5, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 7 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyChartState />
            )}
          </div>

          {/* Steps Bar Chart */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h3 className="font-bold text-lg mb-1 text-slate-900 dark:text-white">Daily Steps</h3>
            <p className="text-sm text-slate-400 mb-5">Target: 8,000 steps/day</p>
            {chartData.length > 0 ? (
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="shortDate" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dx={-10} />
                    <Tooltip
                      cursor={{ fill: '#f1f5f9' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.1)', fontSize: '13px' }}
                    />
                    <Bar dataKey="steps" name="Steps" fill="#0ea5e9" radius={[6, 6, 0, 0]} barSize={36} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyChartState />
            )}
          </div>
        </div>

        {/* AI Recommendations Panel */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-primary-600 via-indigo-700 to-purple-800 p-6 rounded-2xl shadow-xl text-white">
            <div className="flex items-center gap-2 mb-5">
              <Sparkles className="w-6 h-6 text-yellow-300" />
              <h3 className="font-bold text-xl">AI Wellness Plan</h3>
            </div>
            <div className="space-y-3">
              {latestSuggestions.map((sug, i) => (
                <div
                  key={i}
                  className={`backdrop-blur-sm p-4 rounded-xl border text-sm leading-relaxed shadow-sm ${
                    i === 0
                      ? 'bg-white/15 border-white/30 font-semibold'
                      : 'bg-white/10 border-white/15'
                  }`}
                >
                  {sug}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Health Tips */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white flex items-center gap-2">
              <HeartPulse className="w-5 h-5 text-rose-500" /> Health Goals
            </h3>
            <div className="space-y-3">
              <GoalItem label="Sleep" target="7-9 hrs" current={latest.sleep_hours} unit="hrs" met={latest.sleep_hours >= 7} />
              <GoalItem label="Steps" target="8,000+" current={latest.steps} unit="" met={latest.steps >= 8000} />
              <GoalItem label="Activity" target="30+ mins" current={latest.activity_minutes} unit="mins" met={latest.activity_minutes >= 30} />
              <GoalItem label="Stress" target="Low" current={latest.stress_level} unit="" met={latest.stress_level === 'Low'} isText />
            </div>
          </div>
        </div>
      </div>

      {/* ===== LOG METRICS MODAL ===== */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={() => setShowModal(false)}>
          <div
            className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl w-full max-w-lg p-8 relative animate-slide-up"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-2xl">
                <Activity className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Log Today's Metrics</h2>
                <p className="text-sm text-slate-400">Track your daily health data</p>
              </div>
            </div>

            <form onSubmit={handleLog} className="space-y-5">
              {/* Sleep */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  <Moon className="w-4 h-4 text-indigo-500" /> Sleep Hours
                </label>
                <input
                  type="range" min="0" max="14" step="0.5"
                  value={formData.sleep_hours}
                  onChange={e => setFormData({ ...formData, sleep_hours: e.target.value })}
                  className="w-full accent-indigo-600"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>0 hrs</span>
                  <span className="text-lg font-black text-indigo-600 dark:text-indigo-400">{formData.sleep_hours} hrs</span>
                  <span>14 hrs</span>
                </div>
              </div>

              {/* Steps */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  <Footprints className="w-4 h-4 text-sky-500" /> Steps
                </label>
                <input
                  type="number" min="0" max="50000" required
                  value={formData.steps}
                  onChange={e => setFormData({ ...formData, steps: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-lg font-bold"
                  placeholder="e.g. 8000"
                />
              </div>

              {/* Activity */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  <Activity className="w-4 h-4 text-emerald-500" /> Activity Minutes
                </label>
                <input
                  type="number" min="0" max="300" required
                  value={formData.activity_minutes}
                  onChange={e => setFormData({ ...formData, activity_minutes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-lg font-bold"
                  placeholder="e.g. 45"
                />
              </div>

              {/* Stress */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  <Zap className="w-4 h-4 text-amber-500" /> Stress Level
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Low', 'Medium', 'High'].map(level => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setFormData({ ...formData, stress_level: level })}
                      className={`py-3 rounded-xl font-bold text-sm border-2 transition-all ${
                        formData.stress_level === level
                          ? level === 'Low'
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                            : level === 'Medium'
                            ? 'bg-amber-50 border-amber-500 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                            : 'bg-red-50 border-red-500 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                          : 'border-slate-200 dark:border-slate-600 text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      {level === 'Low' ? '🌿' : level === 'Medium' ? '😐' : '🔥'} {level}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {saving ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" /> Save & Get AI Analysis
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ===== Sub-components =====

function MetricCard({ icon, color, bg, title, value, status }) {
  const statusBorder = status === 'good' ? 'border-l-emerald-500' : status === 'warn' ? 'border-l-amber-500' : status === 'bad' ? 'border-l-red-500' : 'border-l-slate-200';
  return (
    <div className={`bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 border-l-4 ${statusBorder} shadow-sm flex items-center gap-4 hover:-translate-y-0.5 transition-transform cursor-default`}>
      <div className={`p-3 rounded-xl ${bg} dark:bg-slate-700/50`}>
        <div className={color}>{icon}</div>
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
        <p className="text-2xl font-black text-slate-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
}

function GoalItem({ label, target, current, unit, met, isText }) {
  const display = isText ? current : (current > 0 ? `${current.toLocaleString()} ${unit}` : '—');
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-700 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</p>
        <p className="text-xs text-slate-400">Target: {target}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-slate-800 dark:text-white">{display}</span>
        {current > 0 || (isText && current !== 'None') ? (
          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${met ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-amber-100 dark:bg-amber-900/30'}`}>
            {met ? <Target className="w-3.5 h-3.5 text-emerald-600" /> : <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function EmptyChartState() {
  return (
    <div className="h-48 flex flex-col items-center justify-center text-center">
      <Activity className="w-12 h-12 text-slate-200 dark:text-slate-600 mb-3" />
      <p className="text-slate-400 font-medium">No data yet</p>
      <p className="text-xs text-slate-300 dark:text-slate-600 mt-1">Click "Log Today's Metrics" to start tracking</p>
    </div>
  );
}
