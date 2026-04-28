import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Trophy, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const gameBoardRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: { x: number, y: number }[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
        case ' ': setIsPaused(prev => !prev); break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const newHead = {
          x: (prevSnake[0].x + direction.x + GRID_SIZE) % GRID_SIZE,
          y: (prevSnake[0].y + direction.y + GRID_SIZE) % GRID_SIZE
        };

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const next = s + 13;
            if (next > highScore) setHighScore(next);
            return next;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameLoop = setInterval(moveSnake, Math.max(70, BASE_SPEED - Math.floor(score / 60) * 8));
    return () => clearInterval(gameLoop);
  }, [direction, food, isGameOver, isPaused, score, highScore, generateFood]);

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="flex justify-between w-full max-w-[400px] font-mono text-xl tracking-[0.2em] uppercase">
        <div className="flex flex-col text-cyan-400">
          <span className="text-[10px] opacity-70">DATA_PKTS</span>
          <span className="font-bold tabular-nums">{score.toString().padStart(6, '0')}</span>
        </div>
        <div className="flex flex-col items-end text-fuchsia-500">
          <span className="text-[10px] opacity-70 flex items-center gap-1 justify-end"><Trophy size={10} /> SYS_RECORD</span>
          <span className="font-bold tabular-nums">{highScore.toString().padStart(6, '0')}</span>
        </div>
      </div>

      <div 
        className="relative bg-zinc-950 border-[4px] border-zinc-900 overflow-hidden shadow-[0_0_0_2px_#333,0_0_60px_rgba(255,0,255,0.1)]"
        style={{ width: 400, height: 400 }}
      >
        {/* Background Noise/Grid */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 grid grid-cols-20 grid-rows-20">
            {Array.from({ length: 400 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-fuchsia-900/30" />
            ))}
          </div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        </div>

        {/* Snake rendering */}
        {snake.map((segment, i) => (
          <div
            key={`${i}-${segment.x}-${segment.y}`}
            className="absolute rounded-none"
            style={{
              left: `${(segment.x / GRID_SIZE) * 100}%`,
              top: `${(segment.y / GRID_SIZE) * 100}%`,
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              backgroundColor: i === 0 ? '#00ffff' : '#ff00ff',
              boxShadow: i === 0 ? '0 0 10px #00ffff' : 'none',
              zIndex: 2,
            }}
          />
        ))}

        {/* Food rendering */}
        <div
          className="absolute bg-white shadow-[0_0_20px_#fff]"
          style={{
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            animation: 'glitch 0.2s infinite',
            zIndex: 1,
          }}
        />

        {/* Game Over Overlay */}
        <AnimatePresence>
          {isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-50 p-8 text-center"
            >
              <h2 
                className="text-6xl font-black text-fuchsia-500 tracking-tighter mb-4 glitch-text" 
                data-text="FATAL_ERROR"
              >
                FATAL_ERROR
              </h2>
              <div className="font-mono text-xs text-cyan-400 mb-8 space-y-1">
                <p>CORE_TEMPERATURE: OVERCRITICAL</p>
                <p>MEMORY_DUMP: {score} PKTS LOST</p>
                <p>REBOOT_INITIATED...</p>
              </div>
              <button 
                onClick={resetGame}
                className="group relative px-10 py-3 bg-transparent border-2 border-cyan-400 text-cyan-400 font-bold uppercase tracking-[0.3em] overflow-hidden hover:text-black transition-colors"
              >
                <span className="relative z-10">REBOOT_SYS</span>
                <div className="absolute inset-0 bg-cyan-400 translate-y-full group-hover:translate-y-0 transition-transform" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pause Overlay */}
        <AnimatePresence>
          {isPaused && !isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 flex items-center justify-center z-40"
            >
              <h2 className="text-4xl font-bold text-white tracking-[0.5em] uppercase italic">I _ HALT _ I</h2>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-8 text-zinc-600 font-mono text-[10px] uppercase tracking-[0.3em]">
        <span>INPUT_SEQ: UP DN LF RT</span>
        <span>BRK_STATE: SPC</span>
      </div>
    </div>
  );
}
