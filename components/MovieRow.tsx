
import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Movie } from '../types';
import MovieCard from './MovieCard';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  showRank?: boolean;
}

const MovieRow: React.FC<MovieRowProps> = ({ title, movies, showRank }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (movies.length === 0) return null;

  return (
    <div className="mb-8 md:mb-12 group px-4 md:px-12">
      <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
        {title}
      </h2>
      
      <div className="relative">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-40 bg-black/40 hover:bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex items-center px-2 cursor-pointer"
        >
          <ChevronLeft size={40} />
        </button>
        
        <div 
          ref={rowRef}
          className="flex gap-4 overflow-x-auto overflow-y-visible py-4 hide-scrollbar"
        >
          {movies.map((movie, idx) => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              rank={showRank ? idx + 1 : undefined}
            />
          ))}
        </div>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-40 bg-black/40 hover:bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex items-center px-2 cursor-pointer"
        >
          <ChevronRight size={40} />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
