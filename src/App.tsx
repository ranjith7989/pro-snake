import { useState, useEffect } from 'react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';
import { Terminal } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const savedHighScore = localStorage.getItem('neonSnakeHighScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    }
  }, []);

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
      localStorage.setItem('neonSnakeHighScore', newScore.toString());
    }
  };

  return (
    <div className="min-h-screen bg-black text-cyan-400 font-mono selection:bg-fuchsia-500/50 flex flex-col relative overflow-hidden scanlines">
      <div className="absolute inset-0 bg-noise z-50 pointer-events-none mix-blend-overlay" />
      
      <header className="w-full p-6 flex flex-col sm:flex-row items-center justify-between border-b-4 border-fuchsia-500 bg-black z-10 relative">
        <div className="flex items-center space-x-3 mb-4 sm:mb-0">
          <div className="p-2 bg-black border-2 border-cyan-500 shadow-[4px_4px_0px_0px_rgba(255,0,255,1)]">
            <Terminal className="w-8 h-8 text-fuchsia-500" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter uppercase glitch-text" data-text="SYS.ARCADE_">
            SYS.ARCADE_
          </h1>
        </div>

        <div className="flex space-x-12 font-mono text-xl">
          <div className="flex flex-col items-end border-r-2 border-cyan-500 pr-6">
            <span className="text-fuchsia-500 uppercase tracking-widest">SCORE_</span>
            <span className="text-3xl font-bold text-cyan-400">
              {score.toString().padStart(4, '0')}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-fuchsia-500 uppercase tracking-widest">HIGH_SCORE_</span>
            <span className="text-3xl font-bold text-cyan-400">
              {highScore.toString().padStart(4, '0')}
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-start p-6 z-10 gap-8 overflow-y-auto relative">
        <div className="w-full max-w-3xl flex flex-col gap-12 items-center mt-4">
          <div className="w-full flex justify-center relative">
            <MusicPlayer />
          </div>

          <div className="w-full flex justify-center">
            <SnakeGame onScoreChange={handleScoreChange} />
          </div>
          
          <div className="w-full max-w-lg p-6 bg-black border-4 border-cyan-500 shadow-[8px_8px_0px_0px_rgba(255,0,255,1)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-fuchsia-500 animate-pulse" />
            <h3 className="text-2xl font-bold text-fuchsia-500 uppercase tracking-widest mb-4 text-center glitch-text" data-text="INPUT_PARAMS">INPUT_PARAMS</h3>
            <ul className="flex justify-center space-x-16 text-xl text-cyan-400 font-mono">
              <li className="flex flex-col items-center gap-2">
                <span className="text-fuchsia-500">VECTOR_</span>
                <span className="bg-cyan-500 text-black px-2">WASD/ARROWS</span>
              </li>
              <li className="flex flex-col items-center gap-2">
                <span className="text-fuchsia-500">HALT_</span>
                <span className="bg-cyan-500 text-black px-2">SPACEBAR</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
