import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Stethoscope, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Signup() {
  const [step, setStep] = useState(1);
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '', email: '', password: '',
    age: '', gender: 'Male', height: '', weight: '',
    known_diseases: '', allergies: '',
    sleep_hours: '8', exercise_frequency: 'Rarely', stress_level: 'Low'
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    
    try {
      const dataToSubmit = {
        ...formData,
        known_diseases: formData.known_diseases.split(',').map(d => d.trim()).filter(Boolean),
        allergies: formData.allergies.split(',').map(a => a.trim()).filter(Boolean),
        lifestyle: {
          sleep_hours: Number(formData.sleep_hours),
          exercise_frequency: formData.exercise_frequency,
          stress_level: formData.stress_level
        }
      };
      
      await register(dataToSubmit);
      navigate('/');
    } catch (err) {
      console.error("SIGNUP EXCEPTION:", err);
      if (err.message === 'Network Error') {
        setError('Network Error: Unable to connect to the backend server. Please ensure the backend server is running on port 5000.');
      } else {
        setError(err.response?.data?.error || err.message || 'Registration failed');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md animate-fade-in">
        <div className="flex justify-center">
          <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-2xl">
            <Stethoscope className="w-10 h-10 text-primary-600 dark:text-primary-400" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Create an account
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600 dark:text-slate-400">
          Step {step} of 3: {step === 1 ? 'Basic Info' : step === 2 ? 'Body Metrics' : 'Lifestyle & Health'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md animate-slide-up">
        <div className="bg-white dark:bg-slate-800 py-8 px-4 shadow-sm sm:rounded-2xl sm:px-10 border border-slate-100 dark:border-slate-700">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <div className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">{error}</div>}
            
            {step === 1 && (
              <div className="space-y-4 animate-fade-in">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                  <input type="text" name="name" required className="input-field mt-1 w-full" value={formData.name} onChange={handleChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Email address</label>
                  <input type="email" name="email" required className="input-field mt-1 w-full" value={formData.email} onChange={handleChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
                  <input type="password" name="password" required className="input-field mt-1 w-full" minLength="6" value={formData.password} onChange={handleChange} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Age</label>
                    <input type="number" name="age" required className="input-field mt-1 w-full" value={formData.age} onChange={handleChange} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Gender</label>
                    <select name="gender" className="input-field mt-1 w-full" value={formData.gender} onChange={handleChange}>
                      <option>Male</option><option>Female</option><option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Height (cm)</label>
                    <input type="number" name="height" required className="input-field mt-1 w-full" value={formData.height} onChange={handleChange} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Weight (kg)</label>
                    <input type="number" name="weight" required className="input-field mt-1 w-full" value={formData.weight} onChange={handleChange} />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4 animate-fade-in">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Known Diseases (comma separated)</label>
                  <input type="text" name="known_diseases" placeholder="e.g. Diabetes, Asthma" className="input-field mt-1 w-full" value={formData.known_diseases} onChange={handleChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Allergies (comma separated)</label>
                  <input type="text" name="allergies" placeholder="e.g. Peanuts, Penicillin" className="input-field mt-1 w-full" value={formData.allergies} onChange={handleChange} />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Sleep (hrs)</label>
                    <input type="number" name="sleep_hours" required className="input-field mt-1 w-full" value={formData.sleep_hours} onChange={handleChange} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Exercise</label>
                    <select name="exercise_frequency" className="input-field mt-1 w-full" value={formData.exercise_frequency} onChange={handleChange}>
                      <option>Rarely</option><option>Weekly</option><option>Daily</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Stress</label>
                    <select name="stress_level" className="input-field mt-1 w-full" value={formData.stress_level} onChange={handleChange}>
                      <option>Low</option><option>Medium</option><option>High</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-4">
              {step > 1 && (
                <button type="button" onClick={() => setStep(step - 1)} className="flex-1 flex justify-center items-center py-2.5 px-4 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </button>
              )}
              <button type="submit" className="flex-1 flex justify-center items-center rounded-xl border border-transparent bg-primary-600 py-2.5 px-4 text-sm font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors">
                {step < 3 ? (<>Next <ArrowRight className="w-4 h-4 ml-2" /></>) : 'Complete Signup'}
              </button>
            </div>
          </form>

          {step === 1 && (
            <div className="mt-6 text-center text-sm">
              <span className="text-slate-500 dark:text-slate-400">Already have an account? </span>
              <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">Sign in here</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
