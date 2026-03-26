import { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 100;

type Point = { x: number; y: number };

export default function SnakeGame({ onScoreChange }: { onScoreChange: (score: number) => void }) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  
  const directionRef = useRef(direction);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    onScoreChange(0);
    setGameOver(false);
    setHasStarted(true);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
    gameAreaRef.current?.focus();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && hasStarted && !gameOver) {
        setIsPaused(prev => !prev);
        return;
      }

      if (gameOver || isPaused || !hasStarted) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (directionRef.current.y === 0) {
            setDirection({ x: 0, y: -1 });
          }
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (directionRef.current.y === 0) {
            setDirection({ x: 0, y: 1 });
          }
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (directionRef.current.x === 0) {
            setDirection({ x: -1, y: 0 });
          }
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (directionRef.current.x === 0) {
            setDirection({ x: 1, y: 0 });
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, isPaused, hasStarted]);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    if (gameOver || isPaused || !hasStarted) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          const newScore = score + 10;
          setScore(newScore);
          onScoreChange(newScore);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameLoop = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameLoop);
  }, [food, gameOver, isPaused, score, onScoreChange, generateFood, hasStarted]);

  return (
    <div 
      className="relative aspect-square w-full max-w-2xl mx-auto bg-black border-4 border-cyan-500 shadow-[8px_8px_0px_0px_rgba(255,0,255,1)] overflow-hidden outline-none"
      tabIndex={0}
      ref={gameAreaRef}
    >
      <div className="absolute top-0 left-0 bg-cyan-500 text-black px-2 py-1 text-sm font-bold z-10">SIMULATION_GRID</div>
      
      {/* Grid Background */}
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.3) 1px, transparent 1px)',
          backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
        }}
      />

      {/* Snake */}
      {snake.map((segment, index) => {
        const isHead = index === 0;
        return (
          <div
            key={`${segment.x}-${segment.y}-${index}`}
            className={`absolute ${isHead ? 'bg-fuchsia-500 z-10' : 'bg-cyan-500 opacity-80'}`}
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(segment.x / GRID_SIZE) * 100}%`,
              top: `${(segment.y / GRID_SIZE) * 100}%`,
              border: '1px solid black'
            }}
          >
            {isHead && (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-1/2 h-1/2 bg-black animate-pulse" />
              </div>
            )}
          </div>
        );
      })}

      {/* Food */}
      <div
        className="absolute bg-yellow-400 animate-pulse"
        style={{
          width: `${100 / GRID_SIZE}%`,
          height: `${100 / GRID_SIZE}%`,
          left: `${(food.x / GRID_SIZE) * 100}%`,
          top: `${(food.y / GRID_SIZE) * 100}%`,
          border: '2px solid black'
        }}
      />

      {/* Overlays */}
      {!hasStarted && (
        <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20">
          <h2 className="text-6xl font-black text-cyan-400 mb-8 glitch-text" data-text="INIT_SNAKE">
            INIT_SNAKE
          </h2>
          <button
            onClick={resetGame}
            className="px-10 py-4 bg-black border-4 border-fuchsia-500 text-fuchsia-500 text-2xl font-bold tracking-widest hover:bg-fuchsia-500 hover:text-black transition-all shadow-[0_0_20px_rgba(255,0,255,0.5)]"
          >
            EXECUTE
          </button>
        </div>
      )}

      {gameOver && (
        <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20">
          <h2 className="text-6xl font-black text-fuchsia-500 mb-4 glitch-text" data-text="FATAL_ERROR">
            FATAL_ERROR
          </h2>
          <p className="text-cyan-400 text-3xl mb-10 font-mono bg-black border-2 border-cyan-500 px-4 py-2">SCORE: {score}</p>
          <button
            onClick={resetGame}
            className="px-10 py-4 bg-black border-4 border-cyan-500 text-cyan-400 text-2xl font-bold tracking-widest hover:bg-cyan-500 hover:text-black transition-all shadow-[0_0_20px_rgba(0,255,255,0.5)]"
          >
            REBOOT_SYS
          </button>
        </div>
      )}

      {isPaused && hasStarted && !gameOver && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-20">
          <h2 className="text-5xl font-bold text-yellow-400 tracking-widest glitch-text" data-text="SYS_HALTED">
            SYS_HALTED
          </h2>
        </div>
      )}
    </div>
  );
}
