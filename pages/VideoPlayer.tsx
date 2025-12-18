
import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Maximize, Settings, Download, Volume2, Play, Pause, RotateCcw, RotateCw } from 'lucide-react';
import { useApp } from '../store';

const VideoPlayer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { movies } = useApp();
  const movie = movies.find(m => m.id === id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const controlsTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = () => {
      setShowControls(true);
      if (controlsTimeoutRef.current) {
        window.clearTimeout(controlsTimeoutRef.current);
      }
      controlsTimeoutRef.current = window.setTimeout(() => {
        if (isPlaying) setShowControls(false);
      }, 3000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (controlsTimeoutRef.current) window.clearTimeout(controlsTimeoutRef.current);
    };
  }, [isPlaying]);

  if (!movie) return null;

  // Fixed the interrupted play() error by handling the promise and checking paused state
  const togglePlay = async () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        try {
          // Store the promise to handle browser playback restrictions or interruptions
          await videoRef.current.play();
        } catch (err) {
          console.warn("Playback prevented or interrupted:", err);
        }
      } else {
        videoRef.current.pause();
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(p);
    }
  };

  const skip = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return [h > 0 ? h : null, m, s]
      .filter((v) => v !== null)
      .map((v) => v!.toString().padStart(2, '0'))
      .join(':')
      .replace(/^0/, '');
  };

  return (
    <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center group overflow-hidden select-none">
      <video 
        ref={videoRef}
        src={movie.streamingLink}
        className="w-full h-full max-h-screen cursor-pointer"
        onTimeUpdate={handleTimeUpdate}
        onClick={togglePlay}
        autoPlay
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        playsInline
      />

      {/* Overlays */}
      <div 
        className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 transition-opacity duration-500 flex flex-col justify-between ${showControls ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        {/* Top bar */}
        <div className="p-6 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="flex items-center gap-4 hover:bg-white/10 p-2 rounded-full transition-colors">
            <ArrowLeft size={32} />
            <span className="text-xl font-bold hidden md:inline">{movie.title}</span>
          </button>
          <div className="flex items-center gap-6">
            <span className="text-xs font-bold border border-white/40 px-2 rounded">{movie.quality}</span>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><Settings size={24} /></button>
          </div>
        </div>

        {/* Center controls */}
        <div className="flex items-center justify-center gap-12 md:gap-24">
          <button onClick={(e) => { e.stopPropagation(); skip(-10); }} className="p-4 bg-black/40 rounded-full hover:bg-white/20 transition-all pointer-events-auto">
            <RotateCcw size={40} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); togglePlay(); }} className="p-8 bg-white text-black rounded-full hover:scale-110 transition-all shadow-xl pointer-events-auto">
            {isPlaying ? <Pause size={48} fill="black" /> : <Play size={48} fill="black" className="translate-x-1" />}
          </button>
          <button onClick={(e) => { e.stopPropagation(); skip(10); }} className="p-4 bg-black/40 rounded-full hover:bg-white/20 transition-all pointer-events-auto">
            <RotateCw size={40} />
          </button>
        </div>

        {/* Bottom bar */}
        <div className="p-6 w-full pointer-events-auto">
          {/* Progress bar container */}
          <div className="group/progress relative w-full h-1.5 bg-white/20 rounded-full mb-6 cursor-pointer" 
               onClick={(e) => {
                 if (videoRef.current) {
                   const rect = e.currentTarget.getBoundingClientRect();
                   const pos = (e.clientX - rect.left) / rect.width;
                   videoRef.current.currentTime = pos * videoRef.current.duration;
                 }
               }}>
            <div className="absolute top-0 left-0 bg-red-600 h-full rounded-full transition-all" style={{ width: `${progress}%` }} />
            <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-red-600 rounded-full scale-0 group-hover/progress:scale-100 transition-transform shadow-lg shadow-red-600/50" 
                 style={{ left: `calc(${progress}% - 8px)` }} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <button onClick={togglePlay} className="hover:scale-110 transition-transform">
                {isPlaying ? <Pause size={28} /> : <Play size={28} />}
              </button>
              <div className="flex items-center gap-4">
                <Volume2 size={24} className="cursor-pointer hover:text-red-500 transition-colors" />
                <span className="text-sm font-medium tabular-nums">
                  {videoRef.current ? formatTime(videoRef.current.currentTime) : '0:00'} / {movie.duration}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <a href={movie.streamingLink} download className="hover:text-red-600 transition-colors">
                <Download size={24} />
              </a>
              <button onClick={toggleFullscreen} className="hover:text-red-600 transition-colors">
                <Maximize size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
