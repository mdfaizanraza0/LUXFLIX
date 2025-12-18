
import React from 'react';
import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { useApp } from '../store';

const Footer: React.FC = () => {
  const { telegramUrl } = useApp();
  
  return (
    <footer className="bg-black/80 pt-16 pb-8 border-t border-white/10 px-4 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="text-3xl font-netflix mb-6 block">
            <span className="text-red-600">LUX</span>
            <span className="text-white">FLIX</span>
          </Link>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">
            Your ultimate destination for premium movies, web series, and exclusive originals. Stream anytime, anywhere.
          </p>
          <a 
            href={telegramUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-sky-600 text-white px-6 py-2 rounded-full font-bold hover:bg-sky-500 transition-colors"
          >
            <Send size={18} /> Join Telegram
          </a>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-white uppercase text-xs tracking-widest">Explore</h4>
          <ul className="space-y-3 text-gray-500 text-sm">
            <li><Link to="/category/Movies" className="hover:text-red-500">Movies</Link></li>
            <li><Link to="/category/Web Series" className="hover:text-red-500">Web Series</Link></li>
            <li><Link to="/category/Anime" className="hover:text-red-500">Anime</Link></li>
            <li><Link to="/category/Asian Dramas" className="hover:text-red-500">Asian Dramas</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-white uppercase text-xs tracking-widest">Support</h4>
          <ul className="space-y-3 text-gray-500 text-sm">
            <li><Link to="/request" className="hover:text-red-500">Request Content</Link></li>
            <li><Link to="/feedback" className="hover:text-red-500">Feedback</Link></li>
            <li><Link to="/profile" className="hover:text-red-500">Account</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-white uppercase text-xs tracking-widest">Legal</h4>
          <ul className="space-y-3 text-gray-500 text-sm">
            <li><Link to="/legal/privacy" className="hover:text-red-500">Privacy Policy</Link></li>
            <li><Link to="/legal/disclaimer" className="hover:text-red-500">Disclaimer</Link></li>
            <li><Link to="/legal/dmca" className="hover:text-red-500">DMCA</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
        <p className="text-gray-600 text-xs">
          &copy; {new Date().getFullYear()} LUXFLIX. All Rights Reserved.
        </p>
        <p className="text-gray-500 text-[10px] italic">
          Bookmark this domain <span className="text-red-500 font-bold">DmList.in</span> to get new domain info if the site is blocked.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
