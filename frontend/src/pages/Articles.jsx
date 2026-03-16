import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Bookmark, ChevronRight, BookOpen } from 'lucide-react';

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const categories = ['All', 'Skincare', 'Haircare', 'Fitness', 'Nutrition', 'Mental health', 'Home remedies'];

  useEffect(() => {
    fetchArticles();
  }, [category]);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const url = `http://localhost:5000/api/articles?` + new URLSearchParams({
        ...(category && category !== 'All' && { category }),
        ...(search && { search })
      });
      const res = await axios.get(url);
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
    </div>
  );
}
