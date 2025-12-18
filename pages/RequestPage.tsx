
import React, { useState } from 'react';
import { Send, History, CheckCircle, Clock } from 'lucide-react';
import { useApp } from '../store';

const RequestPage: React.FC = () => {
  const { addRequest, requests } = useApp();
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState('');
  const [platform, setPlatform] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addRequest(title, language, platform);
    setTitle('');
    setLanguage('');
    setPlatform('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-20 px-4 md:px-12 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-netflix mb-4">Request Content</h1>
        <p className="text-gray-400">Can't find what you're looking for? Let us know!</p>
      </div>

      <div className="grid md:grid-cols-5 gap-12">
        <div className="md:col-span-3">
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">Movie / Series Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter full title..." 
                  required
                  className="w-full bg-black/40 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-2">Language</label>
                  <select 
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    required
                    className="w-full bg-black/40 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
                  >
                    <option value="">Select Language</option>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Spanish">Spanish</option>
                    <option value="Japanese">Japanese</option>
                    <option value="Korean">Korean</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-2">Platform</label>
                  <input 
                    type="text" 
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    placeholder="e.g. Netflix" 
                    className="w-full bg-black/40 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-600/20"
              >
                {submitted ? <CheckCircle size={20} /> : <Send size={20} />}
                {submitted ? 'REQUEST SUBMITTED' : 'SEND REQUEST'}
              </button>
            </form>
          </div>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <History size={20} /> Your Recent Requests
          </h2>
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 hide-scrollbar">
            {requests.length > 0 ? requests.map(req => (
              <div key={req.id} className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center justify-between">
                <div>
                  <h4 className="font-bold truncate max-w-[150px]">{req.title}</h4>
                  <p className="text-xs text-gray-500">{req.language} &bull; {req.platform}</p>
                </div>
                <div className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase flex items-center gap-1 ${req.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-green-500/10 text-green-500'}`}>
                  {req.status === 'pending' ? <Clock size={10} /> : <CheckCircle size={10} />}
                  {req.status}
                </div>
              </div>
            )) : (
              <div className="text-center py-10 text-gray-600">
                <p>No requests found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestPage;
