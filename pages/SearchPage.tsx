
import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useApp } from '../store';
import MovieCard from '../components/MovieCard';

const SearchPage: React.FC = () => {
  const { movies } = useApp();
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    language: '',
    year: '',
  });

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchQuery = movie.title.toLowerCase().includes(query.toLowerCase());
      const matchCat = !filters.category || movie.category === filters.category;
      const matchLang = !filters.language || movie.language === filters.language;
      const matchYear = !filters.year || movie.releaseYear.toString() === filters.year;
      return matchQuery && matchCat && matchLang && matchYear;
    });
  }, [movies, query, filters]);

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-20 px-4 md:px-12">
      <div className="max-w-4xl mx-auto mb-12">
        <div className="relative">
          <input 
            type="text" 
            autoFocus
            placeholder="Search titles, actors, directors..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 p-6 pl-16 rounded-2xl text-xl md:text-2xl focus:outline-none focus:border-red-600 focus:bg-white/10 transition-all shadow-xl"
          />
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={28} />
          {query && (
            <button onClick={() => setQuery('')} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
              <X size={24} />
            </button>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-gray-400 text-sm">
            Found {filteredMovies.length} results
          </p>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${showFilters ? 'bg-red-600 text-white' : 'bg-white/5 hover:bg-white/10'}`}
          >
            <SlidersHorizontal size={18} /> Filters
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 p-6 bg-white/5 rounded-2xl border border-white/10">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase">Category</label>
              <select 
                className="w-full bg-black/40 p-3 rounded-lg border border-white/10 text-sm"
                value={filters.category}
                onChange={e => setFilters({...filters, category: e.target.value})}
              >
                <option value="">All Categories</option>
                <option value="Movies">Movies</option>
                <option value="Web Series">Web Series</option>
                <option value="Anime">Anime</option>
                <option value="Asian Dramas">Asian Dramas</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase">Language</label>
              <select 
                className="w-full bg-black/40 p-3 rounded-lg border border-white/10 text-sm"
                value={filters.language}
                onChange={e => setFilters({...filters, language: e.target.value})}
              >
                <option value="">All Languages</option>
                <option value="English">English</option>
                <option value="Japanese">Japanese</option>
                <option value="Korean">Korean</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase">Year</label>
              <select 
                className="w-full bg-black/40 p-3 rounded-lg border border-white/10 text-sm"
                value={filters.year}
                onChange={e => setFilters({...filters, year: e.target.value})}
              >
                <option value="">All Years</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-8 max-w-7xl mx-auto">
        {filteredMovies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {filteredMovies.length === 0 && (
        <div className="text-center py-24">
          <h3 className="text-2xl text-gray-500 font-bold">No matches found for "{query}"</h3>
          <p className="text-gray-600 mt-2">Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
