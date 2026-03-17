import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Stethoscope, ArrowRight, ArrowLeft, Loader2, CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Signup() {
  const [step, setStep] = useState(1);
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '', email: '', password: '',
    age: '', gender: 'Male', height: '', weight: '',
    known_diseases: '', allergies: '',
    sleep_hours: '8', exercise_frequency: 'Rarely', stress_level: 'Low'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(''); // Clear error when user types
  };

  const handleStepChange = (newStep) => {
    setError('');
    setStep(newStep);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < 3) {
      handleStepChange(step + 1);
      return;
    }

    setIsSubmitting(true);
    setError('');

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

      console.log('Submitting signup data:', dataToSubmit);

      await register(dataToSubmit);
      setShowSuccess(true);
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      console.error("SIGNUP EXCEPTION:", err);
      // Use friendly message from interceptor if available
      const message =
        err.friendlyMessage ||
        err.response?.data?.error ||
        'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success screen
  if (showSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col justify-center items-center py-12 px-4">
        <div className="animate-fade-in text-center">
          <div className="mx-auto w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6 animate-bounce">
            <CheckCircle2 className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Account Created!</h2>
          <p className="text-slate-500 dark:text-slate-400">Welcome to HealthNova. Redirecting you to the dashboard...</p>
          <div className="mt-6">
            <div className="w-48 h-1 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto overflow-hidden">
              <div className="h-full bg-green-500 rounded-full animate-progress" style={{ animation: 'progress 2s ease-in-out forwards' }} />
            </div>
          </div>
        </div>
        <style>{`
          @keyframes progress {
            from { width: 0%; }
            to { width: 100%; }
          }
          .animate-progress {
            animation: progress 2s ease-in-out forwards;
          }
        `}</style>
      </div>
    );
  }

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
        {/* Step indicator */}
        <div className="flex justify-center mt-4 gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                s <= step ? 'w-10 bg-primary-500' : 'w-6 bg-slate-300 dark:bg-slate-600'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md animate-slide-up">
        <div className="bg-white dark:bg-slate-800 py-8 px-4 shadow-sm sm:rounded-2xl sm:px-10 border border-slate-100 dark:border-slate-700">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Clean Alert Component */}
            {error && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/40 animate-fade-in">
                <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-amber-800 dark:text-amber-200">{error}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setError('')}
                  className="text-amber-400 hover:text-amber-600 dark:hover:text-amber-200 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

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
                <button
                  type="button"
                  onClick={() => handleStepChange(step - 1)}
                  disabled={isSubmitting}
                  className="flex-1 flex justify-center items-center py-2.5 px-4 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors disabled:opacity-50"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </button>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 flex justify-center items-center rounded-xl border border-transparent bg-primary-600 py-2.5 px-4 text-sm font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Creating Account...
                  </>
                ) : step < 3 ? (
                  <>Next <ArrowRight className="w-4 h-4 ml-2" /></>
                ) : (
                  'Complete Signup'
                )}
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
