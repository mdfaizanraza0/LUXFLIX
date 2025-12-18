
import React from 'react';
import { useApp } from '../store';
import MovieRow from '../components/MovieRow';
import { User as UserIcon, Settings, Shield, Clock } from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { currentUser, movies } = useApp();

  if (!currentUser) return null;

  const watchlistMovies = movies.filter(m => currentUser.watchlist.includes(m.id));
  const historyMovies = movies.filter(m => currentUser.history.includes(m.id));

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-20 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col md:flex-row items-center gap-8 mb-16">
          <div className="w-32 h-32 bg-red-600/20 rounded-full flex items-center justify-center border-4 border-red-600">
            <UserIcon size={64} className="text-red-600" />
          </div>
          <div className="flex-grow text-center md:text-left">
            <h1 className="text-3xl font-bold mb-1">{currentUser.name}</h1>
            <p className="text-gray-500 mb-6 font-medium">{currentUser.email}</p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <button className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg font-bold hover:bg-white/20 transition-all text-sm">
                <Settings size={16} /> Edit Profile
              </button>
              <button className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg font-bold hover:bg-white/20 transition-all text-sm">
                <Shield size={16} /> Security
              </button>
              <button className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg font-bold hover:bg-white/20 transition-all text-sm">
                <Clock size={16} /> Subscription
              </button>
            </div>
          </div>
          <div className="bg-black/40 p-6 rounded-xl border border-white/5 text-center px-12">
            <div className="text-3xl font-netflix text-red-600">{currentUser.watchlist.length}</div>
            <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Watchlist</div>
          </div>
        </div>

        <div className="space-y-12">
          <MovieRow title="Your Watchlist" movies={watchlistMovies} />
          {historyMovies.length > 0 && <MovieRow title="Continue Watching" movies={historyMovies} />}
          
          {watchlistMovies.length === 0 && (
            <div className="text-center py-20 bg-white/2 rounded-2xl border border-dashed border-white/10">
              <p className="text-gray-500 font-medium">Your watchlist is empty.</p>
              <p className="text-gray-600 text-sm">Add movies to see them here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
