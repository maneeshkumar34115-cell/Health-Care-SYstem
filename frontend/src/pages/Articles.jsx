import { useState, useEffect } from 'react';
import api from '../lib/api';
import { Search, Bookmark, ChevronRight, BookOpen, Sparkles, ArrowRight, Clock, Eye, Heart, Flame, Leaf, Brain, Moon, Dumbbell } from 'lucide-react';
import WellnessModal from '../components/WellnessModal';

const featuredArticles = [
  {
    id: 'antigravity',
    title: 'The Power of Health',
    subtitle: 'Improve your lifestyle & boost overall wellness',
    tag: 'Advanced',
    readTime: '8 min read',
    views: '12.4K',
    gradient: 'from-indigo-600 via-purple-600 to-pink-500',
    accentColor: 'indigo',
  }
];

const curatedCards = [
  { id: 1, title: 'Morning Yoga Flow', subtitle: '15-minute energizing routine', tag: 'Beginner', icon: Leaf, gradient: 'from-emerald-400 to-teal-500', readTime: '5 min', modalType: 'yoga' },
  { id: 2, title: 'Mindful Breathing', subtitle: 'Reduce stress with box breathing', tag: 'Wellness', icon: Brain, gradient: 'from-sky-400 to-blue-500', readTime: '4 min', modalType: 'breathing' },
  { id: 3, title: 'Sleep Optimization', subtitle: 'Science-backed tips for deeper rest', tag: 'Health', icon: Moon, gradient: 'from-violet-400 to-purple-500', readTime: '6 min', modalType: 'sleep' },
  { id: 4, title: 'HIIT at Home', subtitle: 'Burn 500 calories in 30 minutes', tag: 'Fitness', icon: Dumbbell, gradient: 'from-orange-400 to-red-500', readTime: '7 min', modalType: 'hiit' },
];

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [activeModal, setActiveModal] = useState(null);

  const categories = ['All', 'Skincare', 'Haircare', 'Fitness', 'Nutrition', 'Mental health', 'Home remedies'];

  useEffect(() => {
    fetchArticles();
  }, [category]);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const url = `/api/articles?` + new URLSearchParams({
        ...(category && category !== 'All' && { category }),
        ...(search && { search })
      });
      const res = await api.get(url);
      setArticles(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchArticles();
  };

  return (
    <div className="animate-fade-in pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Health & Wellness Tips</h1>
          <p className="text-slate-600 dark:text-slate-400">Discover expert articles for your daily wellness.</p>
        </div>
        
        <form onSubmit={handleSearchSubmit} className="flex bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-1 md:w-80">
          <input 
            type="text" 
            placeholder="Search articles..." 
            className="bg-transparent border-none outline-none px-4 py-2 w-full text-sm dark:text-white"
            value={search} onChange={e => setSearch(e.target.value)}
          />
          <button type="submit" className="bg-primary-600 hover:bg-primary-700 text-white p-2 rounded-lg transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* ============ FEATURED: The Power of Anti-Gravity ============ */}
      <div className="mb-10">
        <div className="relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-500 group cursor-pointer" style={{ borderRadius: '24px' }}>
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500"></div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-400/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl"></div>
          <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-indigo-300/10 rounded-full blur-xl"></div>

          <div className="relative z-10 flex flex-col md:flex-row">
            {/* Left: Content */}
            <div className="flex-1 p-8 md:p-10 flex flex-col justify-between">
              {/* Tags row */}
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/20 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" /> Featured Guide
                </span>
                <span className="bg-amber-400 text-amber-950 text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                  Advanced
                </span>
              </div>

              <div className="mb-6">
                <h2 className="text-3xl md:text-4xl font-black text-white mb-3 leading-tight tracking-tight">
                  The Power of<br />Health
                </h2>
                <p className="text-white/80 text-lg font-medium max-w-md">
                  Improve your lifestyle & boost overall wellness
                </p>
              </div>

              {/* Meta info */}
              <div className="flex items-center gap-5 mb-8">
                <span className="flex items-center gap-1.5 text-white/60 text-sm">
                  <Clock className="w-4 h-4" /> 8 min read
                </span>
                <span className="flex items-center gap-1.5 text-white/60 text-sm">
                  <Eye className="w-4 h-4" /> 12.4K views
                </span>
                <span className="flex items-center gap-1.5 text-white/60 text-sm">
                  <Heart className="w-4 h-4" /> 2.1K likes
                </span>
              </div>

              {/* Read Guide button */}
              <button className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-7 py-3.5 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 w-fit group/btn">
                Read Guide
                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right: Aerial Yoga Illustration (CSS-based) */}
            <div className="hidden md:flex items-center justify-center w-80 relative overflow-hidden">
              {/* Aerial silk lines */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-white/40 via-white/20 to-transparent"></div>
              <div className="absolute top-0 left-[45%] w-0.5 h-3/4 bg-gradient-to-b from-white/30 via-white/10 to-transparent" style={{ transform: 'rotate(5deg)' }}></div>
              <div className="absolute top-0 left-[55%] w-0.5 h-3/4 bg-gradient-to-b from-white/30 via-white/10 to-transparent" style={{ transform: 'rotate(-5deg)' }}></div>
              
              {/* Central glowing orb (person silhouette abstraction) */}
              <div className="relative">
                <div className="w-40 h-40 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-2xl">
                  <div className="w-28 h-28 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/25 flex items-center justify-center shadow-inner">
                      <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.5">
                        {/* Simplified yoga pose */}
                        <circle cx="12" cy="5" r="2" />
                        <path d="M12 7v4" />
                        <path d="M8 18l4-7 4 7" />
                        <path d="M7 11l5 2 5-2" />
                        <path d="M12 3v-2" strokeDasharray="2 2" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                {/* Floating particles */}
                <div className="absolute -top-6 -left-4 w-3 h-3 bg-pink-300/40 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-4 -right-6 w-4 h-4 bg-indigo-300/40 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 -right-10 w-2 h-2 bg-white/30 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute -top-10 right-4 w-2.5 h-2.5 bg-purple-300/40 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============ Curated Wellness Cards ============ */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
            <div className="w-2 h-6 bg-rose-500 rounded-full mr-3"></div>
            Curated For You
          </h2>
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center group transition-colors">
            See All <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {curatedCards.map(card => {
            const Icon = card.icon;
            return (
              <div key={card.id} onClick={() => setActiveModal(card.modalType)} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${card.gradient}`}></div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-full uppercase tracking-wider">{card.tag}</span>
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{card.title}</h3>
                  <p className="text-xs text-slate-400 mb-3 line-clamp-2">{card.subtitle}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {card.readTime}</span>
                    <Bookmark className="w-4 h-4 text-slate-300 dark:text-slate-600 hover:text-blue-500 transition-colors cursor-pointer" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto gap-2 mb-8 pb-2 no-scrollbar">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setCategory(c === 'All' ? '' : c)}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              (category === c || (!category && c === 'All'))
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center p-12">
          <div className="w-8 h-8 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div>
        </div>
      ) : articles.length === 0 ? (
        <div className="text-center p-12 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
          <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">No articles found</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map(article => (
            <div key={article._id} className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden hover:shadow-lg transition-all flex flex-col group cursor-pointer">
              <div className="h-48 bg-slate-100 dark:bg-slate-700 flex items-center justify-center relative overflow-hidden group">
                {article.image_url ? (
                  <img src={article.image_url} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                ) : (
                  <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 group-hover:scale-110 transition-transform duration-500" />
                )}
                <div className="absolute top-4 right-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur p-2 rounded-full cursor-pointer hover:bg-white dark:hover:bg-slate-800 transition-colors">
                  <Bookmark className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-xs font-bold text-primary-600 dark:text-primary-400 tracking-wider uppercase mb-2">
                  {article.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3 mb-6 flex-1">
                  {article.description}
                </p>
                <div className="flex items-center text-primary-600 font-medium text-sm group-hover:text-primary-700 dark:group-hover:text-primary-400">
                  Read Full Article <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {activeModal && <WellnessModal type={activeModal} onClose={() => setActiveModal(null)} />}
    </div>
  );
}

