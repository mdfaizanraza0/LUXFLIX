
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Menu, X, User, LogOut, Bell, Send } from 'lucide-react';
import { useApp } from '../store';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser, setCurrentUser, telegramUrl } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/auth');
  };

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'Movies', path: '/category/Movies' },
    { name: 'Web Series', path: '/category/Web Series' },
    { name: 'Anime', path: '/category/Anime' },
    { name: 'Asian Dramas', path: '/category/Asian Dramas' },
    { name: 'Cartoons', path: '/category/Cartoons' },
    { name: 'Request', path: '/request' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-black shadow-lg' : 'bg-transparent bg-gradient-to-b from-black/80 to-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-3xl font-netflix flex items-center">
            <span className="text-red-600">LUX</span>
            <span className="text-white">FLIX</span>
          </Link>
          <div className="hidden lg:flex items-center gap-6">
            {menuItems.map(item => (
              <Link 
                key={item.name} 
                to={item.path} 
                className={`text-sm font-medium transition-colors hover:text-red-500 ${location.pathname === item.path ? 'text-red-500' : 'text-gray-300'}`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <Link to="/search" className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Search size={22} />
          </Link>
          <div className="hidden md:flex items-center gap-4">
            <Link to="/profile" className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <User size={22} />
            </Link>
            <button onClick={handleLogout} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <LogOut size={22} />
            </button>
          </div>
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <Menu size={26} />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 bg-black z-[100] transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-10">
            <span className="text-3xl font-netflix">
              <span className="text-red-600">LUX</span>
              <span className="text-white">FLIX</span>
            </span>
            <button onClick={() => setIsMenuOpen(false)} className="p-2">
              <X size={32} />
            </button>
          </div>
          
          <div className="flex flex-col gap-6 overflow-y-auto flex-grow">
            {menuItems.map(item => (
              <Link 
                key={item.name} 
                to={item.path} 
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-bold hover:text-red-600 transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <a 
              href={telegramUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-2xl font-bold flex items-center gap-2 text-sky-400"
            >
              Join Telegram <Send size={20} />
            </a>
          </div>

          <div className="mt-auto pt-8 border-t border-white/10 flex flex-col gap-4">
            <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 text-xl">
              <User size={24} /> Profile
            </Link>
            <button onClick={handleLogout} className="flex items-center gap-4 text-xl text-red-500">
              <LogOut size={24} /> Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
