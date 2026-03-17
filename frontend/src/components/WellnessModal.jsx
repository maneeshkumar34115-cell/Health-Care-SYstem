import { useState, useEffect, useRef } from 'react';
import {
  X, Play, Pause, RotateCcw, ChevronRight, Clock, Flame, Wind,
  Moon, Dumbbell, Leaf, Brain, Heart, Star, CheckCircle, Timer,
  Zap, Coffee, Smartphone, Eye, Volume2, Lightbulb
} from 'lucide-react';

// ===== EXERCISE DATA =====

const yogaExercises = [
  {
    name: 'Tadasana (Mountain Pose)',
    description: 'A foundational standing pose that improves posture and body awareness.',
    duration: 45,
    icon: '🧘',
    steps: ['Stand with feet hip-width apart', 'Distribute weight evenly on both feet', 'Engage thighs and lift kneecaps', 'Lengthen spine and reach crown toward sky', 'Relax shoulders down and back', 'Hold for 5 deep breaths']
  },
  {
    name: 'Bhujangasana (Cobra Pose)',
    description: 'A gentle backbend that strengthens the spine and opens the chest.',
    duration: 40,
    icon: '🐍',
    steps: ['Lie face-down, palms beside shoulders', 'Press palms into mat, slowly lift chest', 'Keep elbows slightly bent', 'Roll shoulders back, open chest', 'Look slightly upward', 'Hold for 15–30 seconds, breathe deeply']
  },
  {
    name: 'Balasana (Child\'s Pose)',
    description: 'A restful pose that gently stretches the hips, thighs, and back.',
    duration: 60,
    icon: '🌙',
    steps: ['Kneel on the floor, big toes touching', 'Sit back on heels', 'Walk hands forward, lowering forehead to mat', 'Extend arms in front or rest alongside body', 'Breathe deeply and relax', 'Hold for 30–60 seconds']
  },
  {
    name: 'Adho Mukha Svanasana (Downward Dog)',
    description: 'An energizing pose that stretches the entire body and builds strength.',
    duration: 45,
    icon: '🐕',
    steps: ['Start on hands and knees', 'Tuck toes and lift hips up and back', 'Straighten legs as much as comfortable', 'Press palms firmly into mat', 'Keep head between upper arms', 'Pedal feet gently, hold 5 breaths']
  },
  {
    name: 'Surya Namaskar (Sun Salutation)',
    description: 'A flowing sequence of 12 poses that energizes the entire body.',
    duration: 90,
    icon: '☀️',
    steps: ['Begin in prayer pose (Pranamasana)', 'Raise arms overhead (Hasta Uttanasana)', 'Forward fold (Uttanasana)', 'Half lift, then step back to plank', 'Lower through Chaturanga', 'Cobra → Downward Dog', 'Step forward, fold, rise, prayer pose']
  }
];

const breathingExercises = [
  {
    name: 'Box Breathing (4-4-4-4)',
    description: 'A powerful technique used by Navy SEALs to calm the nervous system.',
    phases: [
      { label: 'Inhale', duration: 4, color: 'from-sky-400 to-blue-500' },
      { label: 'Hold', duration: 4, color: 'from-blue-500 to-indigo-500' },
      { label: 'Exhale', duration: 4, color: 'from-indigo-500 to-purple-500' },
      { label: 'Hold', duration: 4, color: 'from-purple-500 to-sky-400' }
    ],
    icon: '📦',
    cycles: 4
  },
  {
    name: 'Deep Belly Breathing',
    description: 'Simple diaphragmatic breathing to reduce stress and anxiety.',
    phases: [
      { label: 'Inhale deeply', duration: 5, color: 'from-teal-400 to-emerald-500' },
      { label: 'Exhale slowly', duration: 7, color: 'from-emerald-500 to-teal-400' }
    ],
    icon: '🌊',
    cycles: 6
  },
  {
    name: 'Alternate Nostril Breathing',
    description: 'An ancient Pranayama technique that balances left and right brain hemispheres.',
    phases: [
      { label: 'Close right nostril, inhale left', duration: 4, color: 'from-violet-400 to-purple-500' },
      { label: 'Close both, hold', duration: 4, color: 'from-purple-500 to-fuchsia-500' },
      { label: 'Close left nostril, exhale right', duration: 4, color: 'from-fuchsia-500 to-pink-500' },
      { label: 'Inhale right nostril', duration: 4, color: 'from-pink-500 to-violet-400' }
    ],
    icon: '👃',
    cycles: 4
  }
];

const sleepTips = [
  { icon: Clock, title: 'Consistent Schedule', description: 'Go to bed and wake up at the same time every day, even weekends. Your body\'s circadian rhythm responds best to regularity.', color: 'text-indigo-500', bg: 'bg-indigo-50' },
  { icon: Smartphone, title: 'Screen Curfew', description: 'Stop using phones, tablets, and laptops at least 1 hour before bed. Blue light suppresses melatonin production.', color: 'text-sky-500', bg: 'bg-sky-50' },
  { icon: Coffee, title: 'Limit Caffeine', description: 'Avoid caffeine after 2 PM. It has a half-life of 5-6 hours and can significantly impact sleep quality.', color: 'text-amber-500', bg: 'bg-amber-50' },
  { icon: Eye, title: 'Dark Environment', description: 'Use blackout curtains or an eye mask. Even small amounts of light can disrupt deep sleep cycles.', color: 'text-purple-500', bg: 'bg-purple-50' },
  { icon: Volume2, title: 'Calming Sounds', description: 'Try white noise, rain sounds, or soft music. Consistent ambient noise helps the brain enter sleep states.', color: 'text-teal-500', bg: 'bg-teal-50' },
  { icon: Leaf, title: 'Relaxation Routine', description: 'Practice 10 minutes of progressive muscle relaxation or gentle stretching before bed to release physical tension.', color: 'text-emerald-500', bg: 'bg-emerald-50' }
];

const hiitExercises = [
  { name: 'Jumping Jacks', duration: 30, icon: '⭐', description: 'Full-body cardio warmup. Jump while spreading arms and legs wide.' },
  { name: 'Push-ups', duration: 30, icon: '💪', description: 'Chest and arm strength. Modify on knees if needed.' },
  { name: 'Bodyweight Squats', duration: 30, icon: '🦵', description: 'Lower body power. Keep knees behind toes, chest up.' },
  { name: 'High Knees', duration: 30, icon: '🏃', description: 'Intense cardio. Drive knees to chest height rapidly.' },
  { name: 'Plank Hold', duration: 30, icon: '🧱', description: 'Core strength. Keep body straight, engage abs tight.' }
];

// ===== TIMER HOOK =====

function useTimer(totalSeconds) {
  const [timeLeft, setTimeLeft] = useState(totalSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0) {
      setIsRunning(false);
    }
  }, [timeLeft]);

  const start = () => setIsRunning(true);
  const pause = () => setIsRunning(false);
  const reset = (newTime) => {
    setIsRunning(false);
    setTimeLeft(newTime || totalSeconds);
  };

  return { timeLeft, isRunning, start, pause, reset };
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

// ===== MAIN MODAL =====

export default function WellnessModal({ type, onClose }) {
  if (!type) return null;

  const content = {
    yoga: <YogaContent />,
    breathing: <BreathingContent />,
    sleep: <SleepContent />,
    hiit: <HIITContent />
  };

  const titles = {
    yoga: { title: 'Morning Yoga Flow', subtitle: '15-minute energizing routine', gradient: 'from-emerald-500 to-teal-600', icon: '🧘' },
    breathing: { title: 'Mindful Breathing', subtitle: 'Calm your mind and reduce stress', gradient: 'from-sky-500 to-blue-600', icon: '🌬️' },
    sleep: { title: 'Sleep Optimization', subtitle: 'Science-backed tips for deeper rest', gradient: 'from-indigo-500 to-purple-600', icon: '🌙' },
    hiit: { title: 'HIIT Workout at Home', subtitle: 'Burn 500 calories in 7 minutes', gradient: 'from-orange-500 to-red-600', icon: '🔥' }
  };

  const info = titles[type];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-center overflow-y-auto p-4 py-8 animate-fade-in" onClick={onClose}>
      <div
        className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl w-full max-w-2xl relative animate-slide-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`bg-gradient-to-r ${info.gradient} p-6 rounded-t-3xl relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl"></div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-xl text-white transition-colors backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="relative z-10">
            <span className="text-4xl mb-3 block">{info.icon}</span>
            <h2 className="text-2xl font-black text-white mb-1">{info.title}</h2>
            <p className="text-white/80 text-sm">{info.subtitle}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {content[type]}
        </div>
      </div>
    </div>
  );
}

// ===== YOGA CONTENT =====

function YogaContent() {
  const [activeExercise, setActiveExercise] = useState(null);
  const [completedExercises, setCompletedExercises] = useState([]);
  const totalDuration = yogaExercises.reduce((s, e) => s + e.duration, 0);

  return (
    <div className="space-y-4">
      {/* Progress */}
      <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-2xl">
        <div>
          <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">Progress</p>
          <p className="text-xs text-emerald-500">{completedExercises.length}/{yogaExercises.length} exercises</p>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-500" />
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">~{Math.round(totalDuration / 60)} min total</span>
        </div>
      </div>

      {/* Exercise List */}
      {yogaExercises.map((exercise, i) => (
        <ExerciseCard
          key={i}
          exercise={exercise}
          index={i}
          isActive={activeExercise === i}
          isCompleted={completedExercises.includes(i)}
          onStart={() => setActiveExercise(i)}
          onComplete={() => {
            setCompletedExercises(prev => [...prev, i]);
            setActiveExercise(null);
          }}
        />
      ))}

      {completedExercises.length === yogaExercises.length && (
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-5 rounded-2xl text-white text-center">
          <span className="text-3xl block mb-2">🎉</span>
          <p className="font-bold text-lg">Routine Complete!</p>
          <p className="text-white/80 text-sm">Great job completing your morning yoga flow!</p>
        </div>
      )}
    </div>
  );
}

function ExerciseCard({ exercise, index, isActive, isCompleted, onStart, onComplete }) {
  const timer = useTimer(exercise.duration);

  useEffect(() => {
    if (timer.timeLeft === 0 && isActive) {
      onComplete();
    }
  }, [timer.timeLeft, isActive]);

  return (
    <div className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
      isActive ? 'border-emerald-300 dark:border-emerald-700 shadow-lg shadow-emerald-100 dark:shadow-emerald-900/20' :
      isCompleted ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-900/10' :
      'border-slate-100 dark:border-slate-700'
    }`}>
      <div
        className="p-4 flex items-center gap-4 cursor-pointer group"
        onClick={() => !isActive && !isCompleted && onStart()}
      >
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${
          isCompleted ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-slate-100 dark:bg-slate-700'
        }`}>
          {isCompleted ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : exercise.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className={`font-bold text-sm ${isCompleted ? 'text-emerald-600 dark:text-emerald-400 line-through' : 'text-slate-800 dark:text-white'}`}>{exercise.name}</p>
          <p className="text-xs text-slate-400 line-clamp-1">{exercise.description}</p>
        </div>
        <span className="text-xs font-mono text-slate-400 flex-shrink-0">{exercise.duration}s</span>
        {!isActive && !isCompleted && (
          <Play className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 transition-colors flex-shrink-0" />
        )}
      </div>

      {/* Active Exercise Expanded View */}
      {isActive && (
        <div className="px-4 pb-4 space-y-3 border-t border-emerald-100 dark:border-emerald-800 pt-3">
          {/* Timer */}
          <div className="flex items-center justify-center gap-4">
            <div className="text-center">
              <p className="text-4xl font-black text-emerald-600 dark:text-emerald-400 font-mono">{formatTime(timer.timeLeft)}</p>
              <p className="text-xs text-slate-400 mt-1">remaining</p>
            </div>
          </div>

          <div className="flex gap-2 justify-center">
            {timer.isRunning ? (
              <button onClick={timer.pause} className="px-4 py-2 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-xl text-sm font-bold flex items-center gap-1.5">
                <Pause className="w-4 h-4" /> Pause
              </button>
            ) : (
              <button onClick={timer.start} className="px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-xl text-sm font-bold flex items-center gap-1.5">
                <Play className="w-4 h-4" /> {timer.timeLeft < exercise.duration ? 'Resume' : 'Start'}
              </button>
            )}
            <button onClick={() => timer.reset(exercise.duration)} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-sm font-bold flex items-center gap-1.5">
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>

          {/* Steps */}
          <div className="space-y-1.5 mt-2">
            {exercise.steps.map((step, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold flex-shrink-0 text-[10px] mt-0.5">{i + 1}</span>
                {step}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ===== BREATHING CONTENT =====

function BreathingContent() {
  const [activeBreathing, setActiveBreathing] = useState(null);

  return (
    <div className="space-y-4">
      <div className="bg-sky-50 dark:bg-sky-900/20 p-4 rounded-2xl">
        <p className="text-sm text-sky-700 dark:text-sky-300">
          <Brain className="w-4 h-4 inline mr-1" />
          Select a breathing exercise below. Follow the animated guide to regulate your breathing pattern.
        </p>
      </div>

      {breathingExercises.map((exercise, i) => (
        <div key={i} className={`border rounded-2xl overflow-hidden transition-all ${
          activeBreathing === i ? 'border-blue-300 dark:border-blue-700 shadow-lg' : 'border-slate-100 dark:border-slate-700'
        }`}>
          <div
            className="p-4 flex items-center gap-4 cursor-pointer group"
            onClick={() => setActiveBreathing(activeBreathing === i ? null : i)}
          >
            <span className="text-2xl">{exercise.icon}</span>
            <div className="flex-1">
              <p className="font-bold text-sm text-slate-800 dark:text-white">{exercise.name}</p>
              <p className="text-xs text-slate-400">{exercise.description}</p>
            </div>
            <ChevronRight className={`w-5 h-5 text-slate-300 transition-transform ${activeBreathing === i ? 'rotate-90' : ''}`} />
          </div>

          {activeBreathing === i && <BreathingTimer exercise={exercise} />}
        </div>
      ))}
    </div>
  );
}

function BreathingTimer({ exercise }) {
  const [isRunning, setIsRunning] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [phaseTime, setPhaseTime] = useState(exercise.phases[0].duration);
  const [cycle, setCycle] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    if (completed) return;

    const interval = setInterval(() => {
      setPhaseTime(t => {
        if (t <= 1) {
          // Move to next phase
          const nextPhase = currentPhase + 1;
          if (nextPhase >= exercise.phases.length) {
            // Next cycle
            const nextCycle = cycle + 1;
            if (nextCycle >= exercise.cycles) {
              setCompleted(true);
              setIsRunning(false);
              return 0;
            }
            setCycle(nextCycle);
            setCurrentPhase(0);
            return exercise.phases[0].duration;
          }
          setCurrentPhase(nextPhase);
          return exercise.phases[nextPhase].duration;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, currentPhase, cycle, completed]);

  const phase = exercise.phases[currentPhase];
  const progress = 1 - (phaseTime / phase.duration);

  const handleReset = () => {
    setIsRunning(false);
    setCurrentPhase(0);
    setPhaseTime(exercise.phases[0].duration);
    setCycle(0);
    setCompleted(false);
  };

  return (
    <div className="px-4 pb-5 border-t border-blue-100 dark:border-blue-800 pt-4">
      {completed ? (
        <div className="text-center py-4">
          <span className="text-4xl block mb-2">🧘</span>
          <p className="font-bold text-lg text-blue-700 dark:text-blue-400">Session Complete!</p>
          <p className="text-sm text-slate-400 mb-3">You completed {exercise.cycles} cycles. Namaste. 🙏</p>
          <button onClick={handleReset} className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-xl text-sm font-bold">
            <RotateCcw className="w-4 h-4 inline mr-1" /> Restart
          </button>
        </div>
      ) : (
        <>
          {/* Breathing Circle Animation */}
          <div className="flex flex-col items-center mb-4">
            <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${phase.color} flex items-center justify-center shadow-lg transition-all duration-1000 ${
              isRunning ? (phase.label.includes('Inhale') ? 'scale-110' : phase.label.includes('Exhale') ? 'scale-90' : 'scale-100') : 'scale-100'
            }`}>
              <div className="text-center text-white">
                <p className="text-3xl font-black font-mono">{phaseTime}</p>
                <p className="text-xs font-bold uppercase tracking-wider">{phase.label.split(',')[0]}</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3">Cycle {cycle + 1} of {exercise.cycles}</p>
          </div>

          {/* Phase indicators */}
          <div className="flex justify-center gap-1.5 mb-4">
            {exercise.phases.map((p, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${
                i === currentPhase ? 'w-8 bg-blue-500' : i < currentPhase ? 'w-4 bg-blue-300' : 'w-4 bg-slate-200 dark:bg-slate-600'
              }`} />
            ))}
          </div>

          <div className="flex gap-2 justify-center">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-1.5 ${
                isRunning
                  ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isRunning ? <><Pause className="w-4 h-4" /> Pause</> : <><Play className="w-4 h-4" /> {cycle > 0 || currentPhase > 0 ? 'Resume' : 'Start'}</>}
            </button>
            <button onClick={handleReset} className="px-4 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-sm font-bold">
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ===== SLEEP CONTENT =====

function SleepContent() {
  return (
    <div className="space-y-4">
      {/* AI Suggestion */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-5 rounded-2xl text-white">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb className="w-5 h-5 text-yellow-300" />
          <span className="font-bold text-sm">AI Sleep Coach</span>
        </div>
        <p className="text-sm text-white/90 leading-relaxed">
          Based on typical patterns, aim for 7-9 hours of consistent sleep.
          If you're getting less than 6 hours, prioritize the tips below — especially the screen curfew and consistent schedule, which have the highest impact on sleep quality.
        </p>
      </div>

      {/* Tips Grid */}
      <div className="grid grid-cols-1 gap-3">
        {sleepTips.map((tip, i) => {
          const Icon = tip.icon;
          return (
            <div key={i} className="flex items-start gap-4 p-4 bg-white dark:bg-slate-700/50 border border-slate-100 dark:border-slate-600 rounded-xl hover:shadow-md transition-shadow group">
              <div className={`w-10 h-10 rounded-xl ${tip.bg} dark:bg-slate-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                <Icon className={`w-5 h-5 ${tip.color}`} />
              </div>
              <div>
                <p className="font-bold text-sm text-slate-800 dark:text-white mb-0.5">{tip.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{tip.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sleep Checklist */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 p-5 rounded-2xl">
        <h4 className="font-bold text-sm text-indigo-700 dark:text-indigo-400 mb-3">🌙 Tonight's Checklist</h4>
        <SleepChecklist />
      </div>
    </div>
  );
}

function SleepChecklist() {
  const [checked, setChecked] = useState([]);
  const items = [
    'Set consistent alarm for tomorrow',
    'Put phone on Do Not Disturb',
    'No caffeine after 2 PM ✓',
    'Room temperature 65-68°F (18-20°C)',
    '10 minutes of light stretching',
    'Practice gratitude journaling'
  ];

  const toggle = (i) => {
    setChecked(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  };

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div
          key={i}
          onClick={() => toggle(i)}
          className={`flex items-center gap-3 p-2.5 rounded-xl cursor-pointer transition-all text-sm ${
            checked.includes(i)
              ? 'bg-indigo-100 dark:bg-indigo-800/30 text-indigo-700 dark:text-indigo-300'
              : 'hover:bg-indigo-100/50 dark:hover:bg-indigo-800/20 text-slate-600 dark:text-slate-400'
          }`}
        >
          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
            checked.includes(i) ? 'bg-indigo-500 border-indigo-500' : 'border-slate-300 dark:border-slate-500'
          }`}>
            {checked.includes(i) && <CheckCircle className="w-3.5 h-3.5 text-white" />}
          </div>
          <span className={checked.includes(i) ? 'line-through' : ''}>{item}</span>
        </div>
      ))}
      <p className="text-xs text-indigo-400 mt-2 text-center">{checked.length}/{items.length} completed</p>
    </div>
  );
}

// ===== HIIT CONTENT =====

function HIITContent() {
  const [workoutStarted, setWorkoutStarted] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [workoutComplete, setWorkoutComplete] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  const restDuration = 15;
  const totalWorkoutTime = hiitExercises.length * 30 + (hiitExercises.length - 1) * restDuration;

  useEffect(() => {
    if (!workoutStarted || isPaused || workoutComplete) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          if (isResting) {
            // End of rest — move to next exercise
            setIsResting(false);
            return 30;
          } else {
            // End of exercise
            const next = currentExercise + 1;
            if (next >= hiitExercises.length) {
              setWorkoutComplete(true);
              return 0;
            }
            setCurrentExercise(next);
            setIsResting(true);
            return restDuration;
          }
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [workoutStarted, isPaused, isResting, currentExercise, workoutComplete]);

  const handleStart = () => {
    setWorkoutStarted(true);
    setCurrentExercise(0);
    setIsResting(false);
    setWorkoutComplete(false);
    setTimeLeft(30);
    setIsPaused(false);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setWorkoutStarted(false);
    setCurrentExercise(0);
    setIsResting(false);
    setWorkoutComplete(false);
    setTimeLeft(30);
    setIsPaused(false);
  };

  return (
    <div className="space-y-4">
      {/* Workout Info */}
      <div className="flex items-center justify-between bg-orange-50 dark:bg-orange-900/20 p-4 rounded-2xl">
        <div className="flex items-center gap-3">
          <Flame className="w-5 h-5 text-orange-500" />
          <div>
            <p className="text-sm font-bold text-orange-700 dark:text-orange-400">Quick HIIT Circuit</p>
            <p className="text-xs text-orange-500">{hiitExercises.length} exercises • 15s rest between</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <Timer className="w-4 h-4 text-orange-400" />
          <span className="text-sm font-bold text-orange-700 dark:text-orange-400">~{Math.ceil(totalWorkoutTime / 60)} min</span>
        </div>
      </div>

      {/* Active Workout */}
      {workoutStarted && !workoutComplete && (
        <div className={`p-6 rounded-2xl text-center ${isResting ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-gradient-to-br from-orange-500 to-red-500 text-white'}`}>
          <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isResting ? 'text-blue-500' : 'text-white/70'}`}>
            {isResting ? '🧊 Rest' : `Exercise ${currentExercise + 1}/${hiitExercises.length}`}
          </p>
          <p className={`text-xl font-black mb-2 ${isResting ? 'text-blue-700 dark:text-blue-400' : ''}`}>
            {isResting ? 'Get Ready...' : hiitExercises[currentExercise].name}
          </p>
          {!isResting && (
            <p className="text-sm text-white/80 mb-3">{hiitExercises[currentExercise].description}</p>
          )}
          <p className={`text-5xl font-black font-mono ${isResting ? 'text-blue-600 dark:text-blue-400' : ''}`}>
            {timeLeft}
          </p>
          <p className={`text-xs mt-1 ${isResting ? 'text-blue-400' : 'text-white/60'}`}>seconds</p>

          <div className="flex gap-2 justify-center mt-4">
            <button
              onClick={() => setIsPaused(!isPaused)}
              className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 ${
                isResting ? 'bg-blue-100 dark:bg-blue-800/30 text-blue-700' : 'bg-white/20 text-white'
              }`}
            >
              {isPaused ? <><Play className="w-4 h-4" /> Resume</> : <><Pause className="w-4 h-4" /> Pause</>}
            </button>
            <button onClick={handleReset} className={`px-4 py-2 rounded-xl text-sm font-bold ${isResting ? 'bg-slate-100 text-slate-600' : 'bg-white/10 text-white'}`}>
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Workout Complete */}
      {workoutComplete && (
        <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 rounded-2xl text-white text-center">
          <span className="text-4xl block mb-2">🏆</span>
          <p className="font-black text-xl">Workout Complete!</p>
          <p className="text-white/80 text-sm mb-3">You crushed it! ~{Math.ceil(totalWorkoutTime / 60)} minutes of pure effort!</p>
          <div className="flex gap-3 justify-center">
            <div className="bg-white/20 px-4 py-2 rounded-xl">
              <p className="text-xs text-white/70">Exercises</p>
              <p className="font-bold">{hiitExercises.length}</p>
            </div>
            <div className="bg-white/20 px-4 py-2 rounded-xl">
              <p className="text-xs text-white/70">Est. Calories</p>
              <p className="font-bold">~85 kcal</p>
            </div>
          </div>
          <button onClick={handleReset} className="mt-4 px-5 py-2 bg-white text-orange-600 font-bold rounded-xl text-sm">
            <RotateCcw className="w-4 h-4 inline mr-1" /> Restart
          </button>
        </div>
      )}

      {/* Exercise List */}
      <div className="space-y-2">
        {hiitExercises.map((ex, i) => (
          <div
            key={i}
            className={`flex items-center gap-4 p-3 rounded-xl border transition-all ${
              workoutStarted && currentExercise === i && !isResting
                ? 'border-orange-300 bg-orange-50 dark:bg-orange-900/20 dark:border-orange-700'
                : workoutStarted && i < currentExercise
                ? 'border-emerald-200 bg-emerald-50/50 dark:bg-emerald-900/10 dark:border-emerald-800'
                : 'border-slate-100 dark:border-slate-700'
            }`}
          >
            <span className="text-xl w-8 text-center">{i < currentExercise && workoutStarted ? '✅' : ex.icon}</span>
            <div className="flex-1">
              <p className={`font-bold text-sm ${i < currentExercise && workoutStarted ? 'text-emerald-600 line-through' : 'text-slate-800 dark:text-white'}`}>{ex.name}</p>
              <p className="text-xs text-slate-400">{ex.description}</p>
            </div>
            <span className="text-xs font-mono text-slate-400">{ex.duration}s</span>
          </div>
        ))}
      </div>

      {/* Start Button */}
      {!workoutStarted && (
        <button
          onClick={handleStart}
          className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-black rounded-2xl text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Flame className="w-6 h-6" /> Start Workout
        </button>
      )}
    </div>
  );
}
