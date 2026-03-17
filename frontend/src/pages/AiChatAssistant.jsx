import { useState, useRef, useEffect } from 'react';
import axios from 'axios'; // Uses separate AI service (port 8000), not main API
import { Send, User, Bot, AlertTriangle, ChevronRight, Activity, Zap, ShieldAlert, Thermometer, Clock, ActivitySquare, Stethoscope, Pill } from 'lucide-react';
import { Link } from 'react-router-dom';

const QUICK_SYMPTOMS = ["Fever", "Headache", "Cough", "Stomach Pain", "Chest Pain", "Skin Rash"];
const DURATIONS = ["Less than 24 hours", "1-2 days", "3-7 days", "1-2 weeks", "More than 2 weeks"];
const SEVERITIES = ["Mild", "Moderate", "Severe"];
const CONDITIONS = ["None", "Diabetes", "High Blood Pressure", "Heart Disease", "Asthma", "Arthritis", "Thyroid", "Pregnancy"];

export default function AiChatAssistant() {
  const [messages, setMessages] = useState([
    { 
      role: 'ai', 
      content: "Hello! I'm Nova, your AI Health Assistant. Please provide your symptoms and medical details below so I can analyze your health condition.", 
      risk: null, 
      doctors: [] 
    }
  ]);
  
  // Form State
  const [symptomInput, setSymptomInput] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState('');
  const [selectedConditions, setSelectedConditions] = useState([]);
  const [medications, setMedications] = useState('');
  
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const toggleCondition = (condition) => {
    if (condition === "None") {
      setSelectedConditions(["None"]);
      return;
    }
    
    setSelectedConditions(prev => {
      const filtered = prev.filter(c => c !== "None"); // Remove 'None' if they select a real condition
      if (filtered.includes(condition)) {
        return filtered.filter(c => c !== condition);
      } else {
        return [...filtered, condition];
      }
    });
  };

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    
    if (!symptomInput.trim()) {
      alert("Please describe your main symptoms first.");
      return;
    }

    // Combine all inputs into a coherent message for the AI
    let fullMessage = `Symptoms: ${symptomInput}\n`;
    if (selectedDuration) fullMessage += `Duration: ${selectedDuration}\n`;
    if (selectedSeverity) fullMessage += `Severity: ${selectedSeverity}\n`;
    if (selectedConditions.length > 0) fullMessage += `Existing Conditions: ${selectedConditions.join(', ')}\n`;
    if (medications.trim()) fullMessage += `Current Medications: ${medications.trim()}`;

    setMessages(prev => [...prev, { role: 'user', content: fullMessage }]);
    
    // Clear mostly just the main symptom to allow rapid fire questions if needed, 
    // or keep context if they want to modify their request. For this design we'll clear symptom.
    setSymptomInput('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:8000/api/ai/chatbot', { 
        symptoms: fullMessage // Backend receives the combined text and still processes keywords
      });
      
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: res.data.reply,
        risk: res.data.risk_level,
        doctors: res.data.suggested_doctors
      }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: "Sorry, I'm having trouble connecting to my medical database. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-fade-in space-y-6">
      
      {/* 1. Compact Header Card */}
      <div className="bg-gradient-to-r from-teal-600 via-emerald-500 to-blue-500 rounded-3xl p-6 relative overflow-hidden shadow-lg flex items-center justify-between">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="flex z-10 items-center gap-4">
          <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md shadow-inner">
            <Bot className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Nova AI Health Assistant</h1>
            <p className="text-emerald-50 text-sm font-medium flex items-center">
              <Zap className="w-3 h-3 mr-1.5" fill="currentColor"/> Powered by Advanced Medical Models
            </p>
          </div>
        </div>
      </div>

      {/* 2. Chat Response Section (Scrollable Area) */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-4 sm:p-6 overflow-hidden">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center">
          <Activity className="w-5 h-5 mr-2 text-blue-500" /> Consultation History
        </h2>
        
        <div className="max-h-[400px] overflow-y-auto space-y-6 pr-2 scrollbar-hide">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex max-w-[90%] md:max-w-[85%] gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm ${
                  msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-teal-500 text-white'
                }`}>
                  {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>
                
                <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`rounded-3xl px-6 py-4 shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-sm' 
                      : 'bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-tl-sm'
                  }`}>
                    <p className={`text-[15px] ${msg.role === 'user' ? 'text-white' : 'text-slate-800 dark:text-slate-200'} leading-relaxed whitespace-pre-wrap`}>
                      {msg.content}
                    </p>
                  </div>
                  
                  {/* Advanced Medical Advice Panel */}
                  {msg.risk && msg.role === 'ai' && (
                    <div className="mt-3 w-full animate-slide-up">
                      <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm">
                        
                        <div className="space-y-4">
                          <div className={`p-4 rounded-xl flex items-start gap-3 ${
                            msg.risk === 'High' ? 'bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300' :
                            msg.risk === 'Medium' ? 'bg-yellow-50 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300' :
                            'bg-emerald-50 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
                          }`}>
                            {msg.risk === 'High' ? <ShieldAlert className="w-5 h-5 flex-shrink-0 mt-0.5" /> : <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />}
                            <div>
                              <p className="font-bold text-sm uppercase tracking-wide opacity-80 mb-1">Status: {msg.risk} Risk</p>
                              <p className="text-sm font-medium">
                                {msg.risk === 'High' ? 'EMERGENCY WARNING: These symptoms are serious. Please seek immediate medical attention.' : 
                                 msg.risk === 'Medium' ? 'Please consult a doctor if symptoms persist or worsen.' : 
                                 'These symptoms appear to be mild. Rest and monitor your condition.'}
                              </p>
                            </div>
                          </div>

                          {msg.doctors && msg.doctors.length > 0 && (
                            <div className="bg-blue-50/50 dark:bg-blue-900/10 p-3 rounded-xl border border-blue-100/50 dark:border-blue-800/30">
                              <p className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center">
                                <Stethoscope className="w-4 h-4 mr-2 text-blue-500" /> Recommended Specialists
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {msg.doctors.map(doc => (
                                  <Link 
                                    key={doc} 
                                    to={`/doctors?category=${encodeURIComponent(doc)}`}
                                    className="inline-flex items-center bg-white dark:bg-slate-700 px-3 py-1.5 rounded-lg text-sm font-semibold text-blue-700 dark:text-blue-300 shadow-sm border border-blue-100 dark:border-blue-800 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-0.5"
                                  >
                                    {doc} <ChevronRight className="w-3.5 h-3.5 ml-1 opacity-70" />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="flex justify-start animate-fade-in">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-500 text-white flex items-center justify-center shadow-md">
                  <Bot className="w-6 h-6" />
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-3xl rounded-tl-sm px-6 py-4 shadow-sm flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-bounce"></div>
                  <div className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} className="h-2" />
        </div>
      </div>

      {/* 3 & 4 & 5. Symptom Gathering Sections */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        
        {/* Header of Form */}
        <div className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 p-5">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200 flex items-center">
            <Thermometer className="w-5 h-5 mr-2 text-rose-500" /> Describe Your Symptoms
          </h2>
        </div>

        <div className="p-6 space-y-8">
          
          {/* Main Symptom Input & Quick Tags */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">What are you feeling?</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {QUICK_SYMPTOMS.map(item => (
                <button
                  key={item}
                  onClick={() => setSymptomInput(prev => prev ? `${prev}, ${item}` : item)}
                  className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 transition-colors"
                >
                  + {item}
                </button>
              ))}
            </div>
            <textarea 
              value={symptomInput}
              onChange={(e) => setSymptomInput(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 rounded-2xl py-3 px-4 outline-none text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:bg-white focus:border-teal-400 transition-all font-medium text-base resize-none"
              placeholder="e.g. I have a severe headache, mild fever, and a cough..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Duration Section */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center">
                <Clock className="w-4 h-4 mr-1.5 text-blue-500" /> How long have you felt this way?
              </label>
              <div className="flex flex-wrap gap-2">
                {DURATIONS.map(dur => (
                  <button
                    key={dur}
                    onClick={() => setSelectedDuration(dur)}
                    className={`px-3 py-2 rounded-xl border text-sm font-medium transition-all ${
                      selectedDuration === dur 
                        ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm dark:bg-blue-900/30 dark:border-blue-500 dark:text-blue-300' 
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                    }`}
                  >
                    {dur}
                  </button>
                ))}
              </div>
            </div>

            {/* Severity Section */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center">
                <ActivitySquare className="w-4 h-4 mr-1.5 text-orange-500" /> Symptom Severity
              </label>
              <div className="flex gap-2">
                {SEVERITIES.map(sev => (
                  <button
                    key={sev}
                    onClick={() => setSelectedSeverity(sev)}
                    className={`flex-1 px-3 py-2.5 rounded-xl border text-sm font-bold transition-all ${
                      selectedSeverity === sev 
                        ? (sev === 'Mild' ? 'bg-green-50 border-green-500 text-green-700 dark:bg-green-900/30 dark:border-green-500 dark:text-green-300' :
                           sev === 'Moderate' ? 'bg-yellow-50 border-yellow-500 text-yellow-700 dark:bg-yellow-900/30 dark:border-yellow-500 dark:text-yellow-300' :
                           'bg-red-50 border-red-500 text-red-700 dark:bg-red-900/30 dark:border-red-500 dark:text-red-300')
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                    }`}
                  >
                    {sev}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Existing Conditions */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center">
              <Activity className="w-4 h-4 mr-1.5 text-purple-500" /> Existing Medical Conditions
            </label>
            <div className="flex flex-wrap gap-2">
              {CONDITIONS.map(cond => (
                <button
                  key={cond}
                  onClick={() => toggleCondition(cond)}
                  className={`px-3 py-1.5 rounded-full border text-sm font-medium transition-all ${
                    selectedConditions.includes(cond)
                      ? 'bg-purple-50 border-purple-500 text-purple-700 shadow-sm dark:bg-purple-900/30 dark:border-purple-500 dark:text-purple-300' 
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                  }`}
                >
                  {cond}
                </button>
              ))}
            </div>
          </div>

          {/* Current Medications */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center">
              <Pill className="w-4 h-4 mr-1.5 text-teal-500" /> Current Medications
            </label>
            <input 
              type="text"
              value={medications}
              onChange={(e) => setMedications(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 px-4 outline-none text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:border-teal-400 transition-all font-medium text-sm"
              placeholder="e.g. None, or Metformin 500mg"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <button 
              onClick={handleSend}
              disabled={loading || !symptomInput.trim()}
              className="w-full py-4 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 disabled:from-slate-300 disabled:to-slate-300 dark:disabled:from-slate-800 dark:disabled:to-slate-800 text-white rounded-2xl transition-all flex items-center justify-center hover:scale-[1.01] active:scale-[0.99] shadow-md shadow-teal-500/25 disabled:shadow-none font-bold text-lg"
            >
              <Bot className="w-6 h-6 mr-2" />
              Get AI Health Advice
            </button>
          </div>

        </div>
      </div>
      
    </div>
  );
}
