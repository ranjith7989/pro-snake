import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Disc } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "ERR_01: CYBER_PULSE",
    artist: "AI_GEN_ALPHA",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "ERR_02: NEON_OVERDRIVE",
    artist: "AI_GEN_BETA",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "ERR_03: SYNTH_DREAM",
    artist: "AI_GEN_GAMMA",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play error:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-black border-4 border-fuchsia-500 p-6 shadow-[-8px_8px_0px_0px_rgba(0,255,255,1)] relative">
      <div className="absolute top-0 right-0 bg-fuchsia-500 text-black px-2 py-1 text-sm font-bold">AUDIO_SYS_ONLINE</div>
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex items-center justify-between mb-8 mt-4">
        <div className="flex items-center space-x-6">
          <div className={`w-16 h-16 bg-black border-2 border-cyan-500 flex items-center justify-center ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '3s' }}>
            <Disc className="w-10 h-10 text-fuchsia-500" />
          </div>
          <div>
            <h3 className="text-cyan-400 font-bold text-2xl tracking-widest uppercase">{currentTrack.title}</h3>
            <p className="text-fuchsia-500 text-lg uppercase">{`>> ${currentTrack.artist}`}</p>
          </div>
        </div>
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="text-cyan-500 hover:text-fuchsia-500 transition-colors bg-black border-2 border-cyan-500 p-2 hover:border-fuchsia-500"
        >
          {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
      </div>

      <div className="mb-8">
        <div className="h-4 w-full bg-black border-2 border-cyan-500 relative">
          <div 
            className="h-full bg-fuchsia-500 transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-center space-x-12">
        <button 
          onClick={handlePrev}
          className="text-cyan-500 hover:text-black hover:bg-cyan-500 border-2 border-cyan-500 transition-all p-3"
        >
          <SkipBack className="w-8 h-8" />
        </button>
        <button 
          onClick={handlePlayPause}
          className="w-20 h-20 bg-black border-4 border-fuchsia-500 flex items-center justify-center text-fuchsia-500 hover:bg-fuchsia-500 hover:text-black transition-all shadow-[0_0_15px_rgba(255,0,255,0.8)]"
        >
          {isPlaying ? <Pause className="w-10 h-10" /> : <Play className="w-10 h-10 ml-2" />}
        </button>
        <button 
          onClick={handleNext}
          className="text-cyan-500 hover:text-black hover:bg-cyan-500 border-2 border-cyan-500 transition-all p-3"
        >
          <SkipForward className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
}
