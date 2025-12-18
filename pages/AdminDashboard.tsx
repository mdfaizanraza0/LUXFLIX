
import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Film, MessageSquare, Users, Settings, LogOut, 
  Plus, Search, Edit2, Trash2, CheckCircle, Clock, ChevronRight,
  Monitor, Globe, Send, X, Save, AlertCircle, Link as LinkIcon,
  PlayCircle, DownloadCloud, Layers, Mail, Lock, Upload, Image as ImageIcon
} from 'lucide-react';
import { useApp } from '../store';
import { Movie, Category, EpisodeLink } from '../types';

// --- Sub-components ---

const MovieForm = ({ mode = 'add' }: { mode: 'add' | 'edit' }) => {
  const { id } = useParams<{ id: string }>();
  const { movies, setMovies } = useApp();
  const navigate = useNavigate();
  const thumbnailInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);
  
  const initialMovie: Partial<Movie> = {
    title: '',
    description: '',
    thumbnail: '',
    heroBanner: '',
    category: 'Movies',
    genre: [],
    language: 'English',
    releaseYear: new Date().getFullYear(),
    duration: '',
    rating: 0,
    platform: 'LUXFLIX',
    streamingLink: '',
    downloadLink: '',
    quality: '1080p',
    episodeLinks: [],
    combinedLink: '',
    trending: false,
    rank: 1
  };

  const [formData, setFormData] = useState<Partial<Movie>>(initialMovie);
  const [genreInput, setGenreInput] = useState('');

  useEffect(() => {
    if (mode === 'edit' && id) {
      const existing = movies.find(m => m.id === id);
      if (existing) {
        setFormData(existing);
        setGenreInput(existing.genre.join(', '));
      }
    }
  }, [id, mode, movies]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'thumbnail' | 'heroBanner') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Ensure basic validation
    if (!formData.title || !formData.thumbnail || !formData.streamingLink) {
      alert("Please fill in all mandatory fields: Title, Poster, and Streaming Link.");
      return;
    }

    const finalMovie: Movie = {
      ...initialMovie,
      ...formData,
      id: mode === 'edit' ? formData.id! : Date.now().toString(),
      genre: genreInput.split(',').map(g => g.trim()).filter(Boolean),
      rank: formData.trending ? (formData.rank || 1) : undefined
    } as Movie;

    if (mode === 'edit') {
      setMovies(prev => prev.map(m => m.id === finalMovie.id ? finalMovie : m));
    } else {
      setMovies(prev => [finalMovie, ...prev]);
    }
    navigate('/admin/content');
  };

  const addEpisode = () => {
    const newEpisodes = [...(formData.episodeLinks || []), { id: Date.now().toString(), title: '', link: '' }];
    setFormData({ ...formData, episodeLinks: newEpisodes });
  };

  const removeEpisode = (epId: string) => {
    setFormData({ ...formData, episodeLinks: formData.episodeLinks?.filter(e => e.id !== epId) });
  };

  const updateEpisode = (epId: string, field: 'title' | 'link', value: string) => {
    setFormData({
      ...formData,
      episodeLinks: formData.episodeLinks?.map(e => e.id === epId ? { ...e, [field]: value } : e)
    });
  };

  return (
    <div className="max-w-4xl">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">{mode === 'edit' ? 'Edit Content' : 'Add New Content'}</h1>
          <p className="text-gray-500">Enter full details for movies or series below.</p>
        </div>
        <button onClick={() => navigate('/admin/content')} className="text-gray-400 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors"><X /></button>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8 bg-[#0f0f0f] p-8 rounded-2xl border border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <label className="block">
              <span className="text-xs font-bold text-gray-400 uppercase">Title <span className="text-red-600">*</span></span>
              <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-black border border-white/10 p-3 rounded-lg mt-1 focus:border-red-600 outline-none" placeholder="Content Title" />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-gray-400 uppercase">Description</span>
              <textarea required rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-black border border-white/10 p-3 rounded-lg mt-1 focus:border-red-600 outline-none resize-none" placeholder="Plot summary..." />
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-bold text-gray-400 uppercase">Category</span>
                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as Category})} className="w-full bg-black border border-white/10 p-3 rounded-lg mt-1 focus:border-red-600 outline-none">
                  <option>Movies</option>
                  <option>Web Series</option>
                  <option>Cartoons</option>
                  <option>Anime</option>
                  <option>Asian Dramas</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-bold text-gray-400 uppercase">Quality</span>
                <select value={formData.quality} onChange={e => setFormData({...formData, quality: e.target.value})} className="w-full bg-black border border-white/10 p-3 rounded-lg mt-1 focus:border-red-600 outline-none">
                  <option>4K Ultra HD</option>
                  <option>1080p</option>
                  <option>720p</option>
                  <option>HD</option>
                  <option>CAM</option>
                </select>
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="text-xs font-bold text-gray-400 uppercase">Poster <span className="text-red-600">*</span></span>
                <div 
                  onClick={() => thumbnailInputRef.current?.click()}
                  className="aspect-[2/3] bg-black border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-red-600 transition-colors overflow-hidden relative group"
                >
                  {formData.thumbnail ? (
                    <>
                      <img src={formData.thumbnail} className="w-full h-full object-cover" alt="Poster" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <Upload className="text-white" />
                      </div>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="text-gray-600 mb-2" size={32} />
                      <span className="text-[10px] font-bold text-gray-500 uppercase">Upload Poster</span>
                    </>
                  )}
                </div>
                <input 
                  type="file" 
                  hidden 
                  ref={thumbnailInputRef} 
                  accept="image/*" 
                  onChange={(e) => handleFileUpload(e, 'thumbnail')} 
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-gray-400 uppercase">Hero Banner</span>
                <div 
                  onClick={() => bannerInputRef.current?.click()}
                  className="aspect-[2/3] bg-black border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-red-600 transition-colors overflow-hidden relative group"
                >
                  {formData.heroBanner ? (
                    <>
                      <img src={formData.heroBanner} className="w-full h-full object-cover" alt="Banner" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <Upload className="text-white" />
                      </div>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="text-gray-600 mb-2" size={32} />
                      <span className="text-[10px] font-bold text-gray-500 uppercase">Upload Banner</span>
                    </>
                  )}
                </div>
                <input 
                  type="file" 
                  hidden 
                  ref={bannerInputRef} 
                  accept="image/*" 
                  onChange={(e) => handleFileUpload(e, 'heroBanner')} 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-bold text-gray-400 uppercase">Year</span>
                <input required type="number" value={formData.releaseYear} onChange={e => setFormData({...formData, releaseYear: parseInt(e.target.value)})} className="w-full bg-black border border-white/10 p-3 rounded-lg mt-1 focus:border-red-600 outline-none" />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-gray-400 uppercase">IMDb Rating</span>
                <input required type="number" step="0.1" value={formData.rating} onChange={e => setFormData({...formData, rating: parseFloat(e.target.value)})} className="w-full bg-black border border-white/10 p-3 rounded-lg mt-1 focus:border-red-600 outline-none" />
              </label>
            </div>
            <label className="block">
              <span className="text-xs font-bold text-gray-400 uppercase">Genres</span>
              <input type="text" value={genreInput} onChange={e => setGenreInput(e.target.value)} className="w-full bg-black border border-white/10 p-3 rounded-lg mt-1 focus:border-red-600 outline-none" placeholder="Action, Drama, Thriller" />
            </label>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2"><LinkIcon className="text-red-600" size={20} /> Media Links</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="block">
              <span className="text-xs font-bold text-gray-400 uppercase flex items-center gap-1"><PlayCircle size={14} /> Streaming Link <span className="text-red-600">*</span></span>
              <input required type="text" value={formData.streamingLink} onChange={e => setFormData({...formData, streamingLink: e.target.value})} className="w-full bg-black border border-white/10 p-3 rounded-lg mt-1 focus:border-red-600 outline-none" placeholder="Direct MP4 URL" />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-gray-400 uppercase flex items-center gap-1"><DownloadCloud size={14} /> Main Download Link</span>
              <input type="text" value={formData.downloadLink} onChange={e => setFormData({...formData, downloadLink: e.target.value})} className="w-full bg-black border border-white/10 p-3 rounded-lg mt-1 focus:border-red-600 outline-none" placeholder="External download URL" />
            </label>
          </div>

          <div className="space-y-4 pt-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-gray-400 uppercase">Upload Episodes / Individual Links</span>
              <button type="button" onClick={addEpisode} className="text-xs bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg flex items-center gap-1 font-bold transition-colors"><Plus size={14} /> Add Episode</button>
            </div>
            <div className="space-y-3">
              {formData.episodeLinks?.map((ep, idx) => (
                <div key={ep.id} className="flex gap-2 items-center bg-black/40 p-2 rounded-lg border border-white/5">
                  <input type="text" placeholder="Title (e.g. Ep 1)" value={ep.title} onChange={e => updateEpisode(ep.id, 'title', e.target.value)} className="flex-[0.3] bg-black border border-white/10 p-2 rounded focus:border-red-600 outline-none text-sm" />
                  <input type="text" placeholder="Download URL" value={ep.link} onChange={e => updateEpisode(ep.id, 'link', e.target.value)} className="flex-grow bg-black border border-white/10 p-2 rounded focus:border-red-600 outline-none text-sm" />
                  <button type="button" onClick={() => removeEpisode(ep.id)} className="text-red-600 p-2 hover:bg-red-600/10 rounded-full transition-colors"><Trash2 size={16} /></button>
                </div>
              ))}
              {(!formData.episodeLinks || formData.episodeLinks.length === 0) && (
                <div className="text-center py-4 text-xs text-gray-600 italic">No episodes added yet. Click "Add Episode" above.</div>
              )}
            </div>
            <label className="block pt-2">
              <span className="text-xs font-bold text-gray-400 uppercase">Combined File Link (Zip/All)</span>
              <input type="text" value={formData.combinedLink} onChange={e => setFormData({...formData, combinedLink: e.target.value})} className="w-full bg-black border border-white/10 p-3 rounded-lg mt-1 focus:border-red-600 outline-none" placeholder="Link to all episodes combined" />
            </label>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 space-y-4">
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={formData.trending} 
                onChange={e => setFormData({...formData, trending: e.target.checked})} 
                className="w-5 h-5 accent-red-600 bg-black border-white/10 rounded" 
              />
              <span className="font-bold text-gray-400 group-hover:text-white transition-colors">Mark as Trending</span>
            </label>
            
            {formData.trending && (
              <div className="flex items-center gap-3 animate-in fade-in duration-300">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Rank (1-10):</span>
                <input 
                  type="number" 
                  min="1" 
                  max="10" 
                  value={formData.rank || 1} 
                  onChange={e => setFormData({...formData, rank: parseInt(e.target.value)})}
                  className="w-16 bg-black border border-white/10 p-2 rounded focus:border-red-600 outline-none text-center font-bold"
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-4">
          <button type="submit" className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-12 rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-red-600/20">
            <Save size={20} /> {mode === 'edit' ? 'Update Content' : 'Publish Content'}
          </button>
          <button type="button" onClick={() => navigate('/admin/content')} className="bg-white/5 hover:bg-white/10 text-white font-bold py-4 px-8 rounded-lg transition-all border border-white/10">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

const ContentManager = () => {
  const { movies, setMovies } = useApp();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = movies.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">Manage Content</h1>
          <p className="text-gray-500 text-sm">Update or remove items from the streaming library.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-grow md:flex-grow-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input type="text" placeholder="Search by title..." value={search} onChange={e => setSearch(e.target.value)} className="w-full md:w-64 bg-white/5 border border-white/10 pl-10 pr-4 py-2 rounded-lg outline-none focus:border-red-600 transition-colors" />
          </div>
          <Link to="/admin/add" className="bg-red-600 px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-red-700 transition-colors"><Plus size={20} /> Add New</Link>
        </div>
      </header>

      <div className="bg-[#0f0f0f] rounded-2xl border border-white/5 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-gray-500 text-[10px] uppercase font-bold tracking-widest">
              <tr>
                <th className="p-4">Item</th>
                <th className="p-4">Category</th>
                <th className="p-4">Details</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map(movie => (
                <tr key={movie.id} className="hover:bg-white/2 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <img src={movie.thumbnail} className="w-10 h-14 object-cover rounded shadow-md border border-white/5" alt="" />
                      <div>
                        <div className="font-bold group-hover:text-red-500 transition-colors">{movie.title}</div>
                        <div className="text-[10px] text-gray-500 font-bold uppercase tracking-tight">{movie.platform} &bull; {movie.releaseYear}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-[10px] bg-red-600/10 px-2 py-1 rounded text-red-500 font-bold uppercase tracking-wider">{movie.category}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-4 text-[11px]">
                      <div className="text-gray-400 font-bold"><span className="text-yellow-500">★</span> {movie.rating}</div>
                      <div className="text-gray-400 font-bold uppercase">{movie.quality}</div>
                      {movie.trending && <div className="text-red-500 font-bold uppercase animate-pulse text-[9px]">Rank #{movie.rank || '?'}</div>}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2 justify-end">
                      <Link to={`/admin/edit/${movie.id}`} className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"><Edit2 size={16} /></Link>
                      <button onClick={() => { if(confirm('Are you sure you want to permanently delete this content?')) setMovies(movies.filter(m => m.id !== movie.id)) }} className="p-2 bg-red-600/10 text-red-600 rounded-lg hover:bg-red-600/20 transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-gray-600 italic">No content matches your search.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const UserManager = () => {
  const [users] = useState([
    { id: '1', name: 'Faizan Raza', email: 'mdfaizanraza859@gmail.com', status: 'Active', provider: 'Email', role: 'Admin' },
    { id: '2', name: 'Sara Smith', email: 'sara@gmail.com', status: 'Blocked', provider: 'Google', role: 'User' },
    { id: '3', name: 'Guest Viewer', email: 'guest@luxflix.com', status: 'Active', provider: 'Guest', role: 'User' },
  ]);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">User Management</h1>
        <p className="text-gray-500 text-sm">Monitor user activity and manage access permissions.</p>
      </header>

      <div className="bg-[#0f0f0f] rounded-2xl border border-white/5 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-gray-500 text-[10px] uppercase font-bold tracking-widest">
              <tr>
                <th className="p-4">User Details</th>
                <th className="p-4">Role / Provider</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-white/2">
                  <td className="p-4">
                    <div className="font-bold">{user.name}</div>
                    <div className="text-[11px] text-gray-500 font-mono">{user.email}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-[11px] font-bold text-gray-400 uppercase">{user.role} &bull; {user.provider}</div>
                  </td>
                  <td className="p-4">
                    <span className={`text-[9px] font-bold px-2 py-1 rounded-full uppercase tracking-widest ${user.status === 'Active' ? 'bg-green-600/10 text-green-600' : 'bg-red-600/10 text-red-600'}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2 justify-end">
                      <button className="text-[10px] font-bold bg-white/5 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">Block</button>
                      <button className="text-[10px] font-bold text-red-600 bg-red-600/5 px-4 py-2 rounded-lg hover:bg-red-600/10 transition-colors">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- Main Panel Wrapper ---

const AdminDashboard: React.FC = () => {
  const { movies, requests, setIsAdmin, telegramUrl, setTelegramUrl } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('luxflix_admin_session');
    navigate('/admin/login');
  };

  const isActive = (path: string) => location.pathname === path || (path !== '/admin' && location.pathname.startsWith(path));

  return (
    <div className="min-h-screen bg-black flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden p-4 border-b border-white/5 flex justify-between items-center bg-[#0a0a0a] sticky top-0 z-50">
        <h2 className="text-xl font-netflix text-red-600">LUXFLIX ADMIN</h2>
        <button onClick={handleLogout} className="text-red-500 p-2 hover:bg-red-500/10 rounded-full transition-colors"><LogOut size={20} /></button>
      </div>

      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#0a0a0a] border-r border-white/5 flex-shrink-0 lg:sticky lg:top-0 lg:h-screen overflow-y-auto z-40">
        <div className="p-8 hidden lg:block">
          <h2 className="text-2xl font-netflix text-red-600 tracking-wider">LUXFLIX ADMIN</h2>
          <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-1">Version 2.0 Stable</p>
        </div>
        
        <nav className="p-4 space-y-1">
          <Link to="/admin" className={`flex items-center gap-3 p-3 rounded-xl font-bold transition-all ${isActive('/admin') && location.pathname === '/admin' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link to="/admin/content" className={`flex items-center gap-3 p-3 rounded-xl font-bold transition-all ${isActive('/admin/content') || isActive('/admin/edit') || isActive('/admin/add') ? 'bg-red-600 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
            <Film size={20} /> Manage Content
          </Link>
          <Link to="/admin/requests" className={`flex items-center gap-3 p-3 rounded-xl font-bold transition-all ${isActive('/admin/requests') ? 'bg-red-600 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
            <MessageSquare size={20} /> Requests
            {requests.filter(r => r.status === 'pending').length > 0 && <span className="ml-auto w-2 h-2 bg-red-500 rounded-full animate-pulse" />}
          </Link>
          <Link to="/admin/users" className={`flex items-center gap-3 p-3 rounded-xl font-bold transition-all ${isActive('/admin/users') ? 'bg-red-600 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
            <Users size={20} /> User Management
          </Link>
          <Link to="/admin/settings" className={`flex items-center gap-3 p-3 rounded-xl font-bold transition-all ${isActive('/admin/settings') ? 'bg-red-600 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
            <Settings size={20} /> Settings
          </Link>
          
          <div className="pt-10 px-3">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-colors font-bold border border-red-500/20"
            >
              <LogOut size={20} /> Logout
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 lg:p-12 overflow-x-hidden">
        <Routes>
          <Route path="/" element={
            <div className="space-y-10 animate-in fade-in duration-500">
              <header className="flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold">Dashboard</h1>
                  <p className="text-gray-500 text-sm">System performance and library metrics.</p>
                </div>
              </header>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Total Library', val: movies.length, color: 'text-red-600', icon: Film },
                  { label: 'Active Requests', val: requests.filter(r => r.status === 'pending').length, color: 'text-yellow-500', icon: MessageSquare },
                  { label: 'System Users', val: '1.2k', color: 'text-blue-500', icon: Users },
                  { label: 'Uptime', val: '99.9%', color: 'text-green-500', icon: Layers },
                ].map((stat, i) => (
                  <div key={i} className="bg-[#0f0f0f] p-6 rounded-2xl border border-white/5 shadow-sm group hover:border-red-600/20 transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <div className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">{stat.label}</div>
                      <stat.icon size={16} className="text-gray-600 group-hover:text-red-600 transition-colors" />
                    </div>
                    <div className={`text-4xl font-netflix ${stat.color}`}>{stat.val}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                <div className="xl:col-span-2 space-y-6">
                  <div className="bg-[#0f0f0f] rounded-2xl border border-white/5 overflow-hidden shadow-xl">
                    <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/2">
                      <h3 className="font-bold flex items-center gap-2"><Clock size={18} /> Recently Updated</h3>
                      <Link to="/admin/content" className="text-red-500 text-xs font-bold hover:underline uppercase tracking-wider">Manage All</Link>
                    </div>
                    <div className="p-0">
                      {movies.slice(0, 5).map(m => (
                        <div key={m.id} className="flex items-center gap-4 p-4 border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors">
                          <img src={m.thumbnail} className="w-10 h-14 object-cover rounded shadow-md border border-white/10" alt="" />
                          <div className="flex-grow">
                            <div className="font-bold text-sm">{m.title}</div>
                            <div className="text-[10px] text-gray-500 font-bold uppercase tracking-tight">{m.category} &bull; {m.quality}</div>
                          </div>
                          <Link to={`/admin/edit/${m.id}`} className="text-gray-500 hover:text-white p-2 hover:bg-white/10 rounded-full transition-all"><Edit2 size={16} /></Link>
                        </div>
                      ))}
                      {movies.length === 0 && <div className="p-8 text-center text-gray-600 italic">No content in the library.</div>}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-[#0f0f0f] p-8 rounded-2xl border border-white/5 shadow-xl">
                    <h3 className="font-bold mb-6 flex items-center gap-2 text-yellow-500 uppercase tracking-widest text-xs"><AlertCircle size={18} /> Administrative Action</h3>
                    <div className="space-y-4">
                      <Link to="/admin/add" className="w-full bg-red-600 p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-600/30">
                        <Plus size={20} /> Publish New Content
                      </Link>
                      <button onClick={() => alert('Server cache cleared successfully!')} className="w-full bg-white/5 p-4 rounded-xl font-bold border border-white/10 hover:bg-white/10 transition-colors text-sm">
                        Clear Static Cache
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-sky-600/10 p-6 rounded-2xl border border-sky-600/20">
                    <h3 className="text-sky-400 font-bold mb-2 flex items-center gap-2 uppercase tracking-widest text-xs"><Send size={18} /> Telegram Integration</h3>
                    <p className="text-[11px] text-sky-400/60 mb-4 leading-relaxed font-medium">Keep your users informed about domain migrations by updating the Telegram link regularly.</p>
                    <div className="bg-black/40 border border-sky-600/20 p-2 rounded text-[10px] text-sky-400 font-mono mb-4 break-all">
                      {telegramUrl}
                    </div>
                    <Link to="/admin/settings" className="text-xs font-bold text-sky-400 hover:text-white transition-colors flex items-center gap-1">Update Link <ChevronRight size={14} /></Link>
                  </div>
                </div>
              </div>
            </div>
          } />

          <Route path="/content" element={<ContentManager />} />
          <Route path="/add" element={<MovieForm mode="add" />} />
          <Route path="/edit/:id" element={<MovieForm mode="edit" />} />
          <Route path="/users" element={<UserManager />} />
          
          <Route path="/requests" element={
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              <header>
                <h1 className="text-3xl font-bold">Content Requests</h1>
                <p className="text-gray-500 text-sm">Review and fulfill requests submitted by users.</p>
              </header>
              <div className="grid gap-4">
                {requests.length > 0 ? requests.map(req => (
                  <div key={req.id} className="bg-[#0f0f0f] p-6 rounded-2xl border border-white/5 flex items-center justify-between group hover:border-red-600/20 transition-all shadow-lg">
                    <div className="flex gap-6 items-center">
                      <div className={`p-4 rounded-2xl ${req.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-green-500/10 text-green-600'}`}>
                        {req.status === 'pending' ? <Clock size={28} /> : <CheckCircle size={28} />}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold group-hover:text-red-500 transition-colors">{req.title}</h4>
                        <div className="flex items-center gap-4 text-[10px] font-bold text-gray-500 mt-2 uppercase tracking-widest">
                          <span className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded"><Globe size={12} /> {req.language}</span>
                          <span className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded"><Monitor size={12} /> {req.platform}</span>
                          <span className="text-gray-600">{new Date(req.timestamp).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => {
                        const win = window.open(`https://www.google.com/search?q=${encodeURIComponent(req.title)} streaming link`, '_blank');
                        win?.focus();
                      }} className="p-3 bg-white/5 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-colors" title="Search for content"><Search size={18} /></button>
                      <button 
                        onClick={() => {
                          const updated = requests.map(r => r.id === req.id ? { ...r, status: r.status === 'pending' ? 'completed' : 'pending' } : r);
                          localStorage.setItem('luxflix_requests', JSON.stringify(updated));
                          window.location.reload();
                        }}
                        className={`px-6 py-3 rounded-xl font-bold transition-all shadow-md ${req.status === 'pending' ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-white/5 hover:bg-white/10 text-gray-400'}`}
                      >
                        {req.status === 'pending' ? 'Approve' : 'Done'}
                      </button>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-24 bg-[#0f0f0f] rounded-2xl border border-dashed border-white/10 text-gray-600 font-medium">
                    All clear! No pending requests at the moment.
                  </div>
                )}
              </div>
            </div>
          } />

          <Route path="/settings" element={
            <div className="max-w-3xl space-y-10 animate-in slide-in-from-right-4 duration-500">
              <header>
                <h1 className="text-3xl font-bold">System Configuration</h1>
                <p className="text-gray-500 text-sm">Manage global variables and security settings.</p>
              </header>
              <div className="bg-[#0f0f0f] p-8 rounded-2xl border border-white/5 space-y-10 shadow-2xl">
                <div className="space-y-4">
                  <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Global Telegram URL</label>
                  <div className="flex gap-3">
                    <div className="flex-grow relative group">
                      <Send className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-400 group-focus-within:scale-110 transition-transform" size={20} />
                      <input 
                        type="url" 
                        value={telegramUrl}
                        onChange={e => setTelegramUrl(e.target.value)}
                        className="w-full bg-black border border-white/10 p-4 pl-12 rounded-xl focus:border-red-600 outline-none font-mono text-sm transition-all"
                        placeholder="https://t.me/..."
                      />
                    </div>
                    <button onClick={() => alert('Platform link updated successfully!')} className="bg-red-600 px-8 rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 active:scale-95">UPDATE</button>
                  </div>
                </div>

                <div className="pt-10 border-t border-white/5">
                  <h3 className="font-bold mb-6 flex items-center gap-2 uppercase tracking-widest text-xs"><Lock className="text-red-600" size={16} /> Authentication Methods</h3>
                  <div className="space-y-3">
                    {[
                      { name: 'Email / Password Auth', icon: Mail, enabled: true },
                      { name: 'Google Cloud Identity', icon: Globe, enabled: true },
                      { name: 'Facebook Graph API', icon: Monitor, enabled: false },
                    ].map((method, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-black/40 rounded-xl border border-white/5 group hover:border-white/10 transition-colors">
                        <div className="flex items-center gap-4">
                          <method.icon className={`transition-colors ${method.enabled ? 'text-gray-300' : 'text-gray-600'}`} size={20} />
                          <span className={`font-bold text-sm ${method.enabled ? 'text-gray-200' : 'text-gray-500'}`}>{method.name}</span>
                        </div>
                        <div className={`w-12 h-6 rounded-full flex items-center p-1 cursor-pointer transition-all ${method.enabled ? 'bg-red-600 justify-end' : 'bg-white/10 justify-start opacity-50'}`}>
                          <div className="w-4 h-4 bg-white rounded-full shadow-md" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-10 border-t border-white/5">
                  <h3 className="font-bold mb-2 text-red-500 uppercase tracking-widest text-[10px]">Critical Zone</h3>
                  <p className="text-[11px] text-gray-600 mb-6 font-medium italic leading-relaxed">System-wide actions that modify or purge local data persistence.</p>
                  <div className="flex flex-wrap gap-4">
                    <button onClick={() => { if(confirm('Factory Reset: This will clear all local storage including movies, users, and settings. Are you sure?')) { localStorage.clear(); window.location.href = '/'; } }} className="bg-red-600/5 text-red-600 border border-red-600/20 px-6 py-3 rounded-xl font-bold hover:bg-red-600/10 transition-all text-[11px] uppercase tracking-wider">Purge All Data</button>
                    <button className="bg-white/5 border border-white/10 px-6 py-3 rounded-xl font-bold hover:bg-white/10 transition-all text-[11px] uppercase tracking-wider text-gray-400">Enable Maintenance</button>
                  </div>
                </div>
              </div>
            </div>
          } />
        </Routes>
      </main>
    </div>
  );
};

export default AdminDashboard;
