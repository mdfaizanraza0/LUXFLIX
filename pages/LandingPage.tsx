
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../store';
import { Chrome, Facebook } from 'lucide-react';

const LandingPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setCurrentUser } = useApp();
  const navigate = useNavigate();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Simplified Auth Logic for Prototype
    const mockUser = {
      id: 'u1',
      name: email.split('@')[0],
      email,
      role: 'user' as const,
      watchlist: [],
      history: []
    };
    setCurrentUser(mockUser);
    navigate('/');
  };

  const handleSkip = () => {
    const guestUser = {
      id: 'guest',
      name: 'Guest User',
      email: 'guest@luxflix.com',
      role: 'user' as const,
      watchlist: [],
      history: []
    };
    setCurrentUser(guestUser);
    navigate('/');
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 bg-black overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img 
          src="https://picsum.photos/seed/bg/1920/1080" 
          alt="Background" 
          className="w-full h-full object-cover opacity-50 blur-sm scale-105"
        />
      </div>

      <div className="relative z-20 w-full max-w-md bg-black/80 backdrop-blur-xl p-8 md:p-12 rounded-2xl border border-white/10 shadow-2xl">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-netflix mb-2">
            <span className="text-red-600">LUX</span>
            <span className="text-white">FLIX</span>
          </h1>
          <p className="text-gray-400 font-medium">All OTT content in one place</p>
        </div>

        <div className="flex mb-8 bg-white/5 p-1 rounded-lg">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-3 text-sm font-bold rounded-md transition-all ${isLogin ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            LOGIN
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-3 text-sm font-bold rounded-md transition-all ${!isLogin ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            SIGN UP
          </button>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          {!isLogin && (
            <input 
              type="text" 
              placeholder="Full Name" 
              required
              className="w-full bg-white/10 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
            />
          )}
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-white/10 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full bg-white/10 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
          />
          {!isLogin && (
            <input 
              type="password" 
              placeholder="Confirm Password" 
              required
              className="w-full bg-white/10 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
            />
          )}

          <button 
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-colors shadow-lg shadow-red-600/20"
          >
            {isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}
          </button>
        </form>

        <div className="mt-8 flex flex-col gap-4">
          <div className="flex items-center gap-4 text-gray-500 my-2">
            <div className="h-[1px] bg-white/10 flex-grow" />
            <span className="text-xs font-bold">OR CONNECT WITH</span>
            <div className="h-[1px] bg-white/10 flex-grow" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 py-3 rounded-lg border border-white/10 transition-colors">
              <Chrome size={18} /> <span className="text-sm font-bold">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 py-3 rounded-lg border border-white/10 transition-colors">
              <Facebook size={18} /> <span className="text-sm font-bold">Facebook</span>
            </button>
          </div>

          <button 
            onClick={handleSkip}
            className="text-gray-400 hover:text-white text-sm font-medium mt-4 underline underline-offset-4 decoration-white/20"
          >
            Skip for now, explore as Guest
          </button>
          
          <div className="flex justify-between items-center pt-6 border-t border-white/5">
            <Link to="/admin/login" className="text-xs text-gray-500 hover:text-red-500 transition-colors font-bold uppercase tracking-wider">
              Admin Login
            </Link>
            {isLogin && (
              <button className="text-xs text-gray-500 hover:text-white transition-colors">
                Forgot Password?
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
