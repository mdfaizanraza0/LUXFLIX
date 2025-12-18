
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Download, Plus, Check, Star, Calendar, Clock, Globe } from 'lucide-react';
import { useApp } from '../store';

const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { movies, toggleWatchlist, currentUser } = useApp();
  const movie = movies.find(m => m.id === id);

  if (!movie) return <div className="h-screen flex items-center justify-center">Loading...</div>;

  const isInWatchlist = currentUser?.watchlist.includes(movie.id);

  return (
    <div className="min-h-screen pb-20 pt-16 md:pt-0">
      {/* Background Hero */}
      <div className="relative h-[50vh] md:h-[70vh]">
        <img 
          src={movie.heroBanner || movie.thumbnail} 
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 -mt-32 md:-mt-48 relative z-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="w-full max-w-[280px] mx-auto md:mx-0 flex-shrink-0">
            <img 
              src={movie.thumbnail} 
              alt={movie.title}
              className="w-full aspect-[2/3] object-cover rounded-xl shadow-2xl border border-white/10"
            />
          </div>

          {/* Details */}
          <div className="flex-grow pt-4 md:pt-12">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                {movie.category}
              </span>
              <span className="text-gray-400 text-sm">{movie.platform}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-netflix mb-4">{movie.title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-gray-300 mb-8">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star size={16} fill="currentColor" /> {movie.rating}
              </div>
              <div className="flex items-center gap-1">
                <Calendar size={16} /> {movie.releaseYear}
              </div>
              <div className="flex items-center gap-1">
                <Clock size={16} /> {movie.duration}
              </div>
              <div className="flex items-center gap-1">
                <Globe size={16} /> {movie.language}
              </div>
              <span className="border border-gray-600 px-2 py-0.5 rounded text-xs">
                {movie.quality}
              </span>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-3xl">
              {movie.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Link 
                to={`/watch/${movie.id}`}
                className="flex items-center gap-2 bg-red-600 text-white px-10 py-4 rounded-md font-bold hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20"
              >
                <Play fill="currentColor" size={20} /> Watch Now
              </Link>
              
              <button 
                onClick={() => toggleWatchlist(movie.id)}
                className={`flex items-center gap-2 border border-white/20 px-6 py-4 rounded-md font-bold hover:bg-white/10 transition-colors ${isInWatchlist ? 'text-green-500' : ''}`}
              >
                {isInWatchlist ? <Check size={20} /> : <Plus size={20} />} Watchlist
              </button>

              {movie.downloadLink && (
                <a 
                  href={movie.downloadLink} 
                  className="flex items-center gap-2 bg-white/10 text-white px-6 py-4 rounded-md font-bold hover:bg-white/20 transition-colors"
                >
                  <Download size={20} /> Download
                </a>
              )}
            </div>

            {/* Episodes / Parts Section if applicable */}
            {movie.category === 'Web Series' || movie.category === 'Anime' ? (
              <div className="bg-white/5 rounded-xl p-6 md:p-8 border border-white/10">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  Episodes & Downloads
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {movie.episodeLinks?.map((ep, i) => (
                    <div key={ep.id} className="flex items-center justify-between bg-black/40 p-4 rounded-lg border border-white/5 hover:border-red-600/50 transition-colors group">
                      <span className="font-bold">Episode {i + 1}: {ep.title}</span>
                      <a href={ep.link} className="text-red-600 font-bold hover:underline flex items-center gap-1">
                        <Download size={16} /> Download
                      </a>
                    </div>
                  )) || (
                    <p className="text-gray-500 italic">No individual episodes listed yet.</p>
                  )}
                </div>
                {movie.combinedLink && (
                  <div className="mt-8 pt-8 border-t border-white/10">
                    <a href={movie.combinedLink} className="flex items-center justify-center gap-2 bg-white text-black py-4 rounded-md font-bold hover:bg-gray-200 transition-colors">
                      <Download size={20} /> Download Full Series (Combined Zip)
                    </a>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
