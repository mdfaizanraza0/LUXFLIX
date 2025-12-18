
import React from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../store';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';

const HomePage: React.FC = () => {
  const { movies } = useApp();
  const { cat } = useParams<{ cat?: string }>();

  // Filter if viewing a specific category
  const displayMovies = cat 
    ? movies.filter(m => m.category === cat) 
    : movies;

  const trendingMovies = movies.filter(m => m.trending).sort((a, b) => (a.rank || 0) - (b.rank || 0)).slice(0, 10);
  const latestMovies = [...movies].sort((a, b) => b.releaseYear - a.releaseYear).slice(0, 15);
  const animeMovies = movies.filter(m => m.category === 'Anime');
  const seriesMovies = movies.filter(m => m.category === 'Web Series');
  const cartoonMovies = movies.filter(m => m.category === 'Cartoons');
  const asianMovies = movies.filter(m => m.category === 'Asian Dramas');

  const featuredMovie = movies[0];

  return (
    <div className="pb-20">
      {!cat && featuredMovie && <HeroBanner movie={featuredMovie} />}
      
      <div className={`space-y-4 ${!cat ? '-mt-24 md:-mt-32' : 'pt-24'} relative z-10`}>
        {cat ? (
          <div className="px-4 md:px-12">
            <h1 className="text-3xl md:text-5xl font-netflix mb-10 text-red-600">{cat}</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-8">
              {displayMovies.map(movie => (
                <div key={movie.id} className="min-w-0">
                  <div className="aspect-[2/3] relative rounded-md overflow-hidden group">
                    <img src={movie.thumbnail} alt={movie.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                    <a href={`#/movie/${movie.id}`} className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <span className="bg-red-600 text-white px-4 py-2 rounded-md font-bold">Details</span>
                    </a>
                  </div>
                  <h3 className="mt-2 font-bold truncate">{movie.title}</h3>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <MovieRow title="Trending Now" movies={trendingMovies} showRank />
            <MovieRow title="Latest Releases" movies={latestMovies} />
            <MovieRow title="Web Series" movies={seriesMovies} />
            <MovieRow title="Asian Dramas" movies={asianMovies} />
            <MovieRow title="Anime" movies={animeMovies} />
            <MovieRow title="Cartoons" movies={cartoonMovies} />
            
            {/* Platforms Section */}
            <div className="px-4 md:px-12 py-12">
              <h2 className="text-xl md:text-2xl font-bold mb-8">Available Platforms</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {['Netflix', 'Prime Video', 'Disney+', 'HBO Max', 'Hulu', 'Crunchyroll'].map(platform => (
                  <div key={platform} className="bg-white/5 hover:bg-white/10 p-6 rounded-xl border border-white/10 flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer">
                    <span className="font-netflix text-2xl tracking-widest text-white/40 group-hover:text-white">{platform}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default HomePage;
