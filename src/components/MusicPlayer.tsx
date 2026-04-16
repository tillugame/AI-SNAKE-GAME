import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music, ListMusic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Track } from '@/src/types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Nights',
    artist: 'SynthWave AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon/400/400',
  },
  {
    id: '2',
    title: 'Midnight Drive',
    artist: 'Cyber Beats',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber/400/400',
  },
  {
    id: '3',
    title: 'Digital Dreams',
    artist: 'Lo-Fi Generator',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/dreams/400/400',
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(70);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setProgress((current / total) * 100);
      setDuration(total);
    }
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      const newTime = (value[0] / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(value[0]);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full h-full flex items-center justify-between px-6 relative overflow-hidden group font-mono">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
        onLoadedMetadata={handleTimeUpdate}
      />

      {/* NODE_INFO */}
      <div className="flex items-center gap-3 w-[220px] shrink-0 border-r border-neon-cyan/20 h-full">
        <div className="w-[40px] h-[40px] bg-neon-cyan text-black flex items-center justify-center text-xl font-black shadow-[4px_4px_0_#FF00FF]">
          {isPlaying ? '▶' : '■'}
        </div>
        <div className="overflow-hidden">
          <div className="text-[12px] font-black truncate text-neon-cyan uppercase tracking-tighter">{currentTrack.title}</div>
          <div className="text-[9px] text-neon-magenta truncate uppercase">{currentTrack.artist}</div>
        </div>
      </div>

      {/* SIGNAL_CONTROLS */}
      <div className="flex items-center gap-4 shrink-0 px-4">
        <button 
          onClick={handlePrev}
          className="text-neon-cyan hover:text-neon-magenta transition-colors cursor-pointer text-xs"
        >
          [PREV]
        </button>
        
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="px-4 py-2 bg-neon-magenta text-black font-black uppercase text-xs hover:bg-neon-cyan transition-colors cursor-pointer shadow-[4px_4px_0_#00FFFF]"
        >
          {isPlaying ? 'PAUSE' : 'PLAY'}
        </button>

        <button 
          onClick={handleNext}
          className="text-neon-cyan hover:text-neon-magenta transition-colors cursor-pointer text-xs"
        >
          [NEXT]
        </button>
      </div>

      {/* BUFFER_PROGRESS */}
      <div className="flex-grow max-w-[350px] mx-4 space-y-1">
        <div className="relative h-4 bg-neon-cyan/10 border border-neon-cyan/30 overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-neon-cyan/40"
            style={{ width: `${progress}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-[8px] text-neon-cyan font-bold pointer-events-none">
            BUFFERING: {Math.round(progress)}%
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress}
            onChange={(e) => handleSeek([parseFloat(e.target.value)])}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
        </div>
        <div className="flex justify-between text-[8px] text-neon-cyan/60 uppercase tracking-widest">
          <span>T-{formatTime(audioRef.current?.currentTime || 0)}</span>
          <span>T-{formatTime(duration)}</span>
        </div>
      </div>

      {/* AMPLITUDE */}
      <div className="flex items-center gap-2 w-[100px] shrink-0 border-l border-neon-cyan/20 h-full pl-4">
        <div className="text-[8px] text-neon-cyan uppercase">AMP</div>
        <div className="relative h-2 bg-neon-magenta/10 border border-neon-magenta/30 flex-grow overflow-hidden">
          <div 
            className="h-full bg-neon-magenta"
            style={{ width: `${volume}%` }}
          />
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(parseInt(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
        </div>
      </div>
    </div>
  );
};
