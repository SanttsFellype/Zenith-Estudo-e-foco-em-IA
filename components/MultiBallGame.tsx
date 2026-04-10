import React, { useRef, useEffect, useState, useContext, useCallback } from 'react';
import { useTimer } from '../hooks/useTimer';
import { BREAK_DURATION_SECONDS } from '../constants';
import { ThemeContext } from '../contexts/ThemeContext';
import AnimatedButton from './AnimatedButton';

interface MultiBallGameProps {
  onBack: () => void;
  onBreakEnd: () => void;
  isBreakTime: boolean;
}

const MultiBallGame: React.FC<MultiBallGameProps> = ({ onBack, onBreakEnd, isBreakTime }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [time, setTime] = useState(0);
  const [record, setRecord] = useState(() => parseFloat(localStorage.getItem('multiBallRecord') || '0'));
  const [gameOver, setGameOver] = useState(false);
  const { theme } = useContext(ThemeContext);

  const gameLoopRef = useRef<number | null>(null);
  const gameState = useRef({
    balls: [] as any[],
    boxes: [] as any[],
    paddle: { width: 75, height: 10, x: 0, y: 0, color: '' },
    isGameRunning: false,
    startTime: 0,
    lastBoxSpawnTime: 0,
    lastTimeUpdate: 0,
  });

  const handleBreakEnd = useCallback(() => {
    alert('Tempo de descanso esgotado! De volta aos estudos.');
    onBreakEnd();
  }, [onBreakEnd]);

  const { formattedTime: breakFormattedTime, start: startBreakTimer, stop: stopBreakTimer } = useTimer(BREAK_DURATION_SECONDS, handleBreakEnd);

  const stopGame = useCallback((finalTime: number) => {
    gameState.current.isGameRunning = false;
    if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
    }
    setTime(finalTime); // Ensure final time is displayed
    
    setRecord(prevRecord => {
      if (finalTime > prevRecord) {
        localStorage.setItem('multiBallRecord', finalTime.toString());
        return finalTime;
      }
      return prevRecord;
    });

    setGameOver(true);
    if (isBreakTime) {
      stopBreakTimer();
    }
  }, [isBreakTime, stopBreakTimer]);

  const startGame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const gameColor = getComputedStyle(document.documentElement).getPropertyValue('--color-game2').trim();
    const boxColor = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim();

    setGameOver(false);
    setTime(0);

    gameState.current = {
        balls: [{ x: canvas.width / 2, y: canvas.height / 2, vx: 2, vy: -2, radius: 10, color: `rgb(${gameColor})` }],
        boxes: [],
        paddle: { width: 75, height: 10, x: canvas.width / 2 - 37.5, y: canvas.height - 20, color: `rgb(${gameColor})` },
        isGameRunning: true,
        startTime: performance.now(),
        lastBoxSpawnTime: 0,
        lastTimeUpdate: 0,
    };

    if (isBreakTime) {
        startBreakTimer();
    }

    const gameLoop = (timestamp: number) => {
        const state = gameState.current;
        if (!state.isGameRunning) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const currentTime = (timestamp - state.startTime) / 1000;

        if (timestamp - state.lastTimeUpdate > 100) { // Throttle React state updates
            setTime(currentTime);
            state.lastTimeUpdate = timestamp;
        }

        // --- UPDATE LOGIC ---
        const BOX_SPAWN_INTERVAL = 10;
        if (currentTime - state.lastBoxSpawnTime > BOX_SPAWN_INTERVAL) {
            state.lastBoxSpawnTime = currentTime;
            const boxX = Math.random() * (canvas.width - 40);
            const boxY = Math.random() * (canvas.height / 2);
            state.boxes.push({ x: boxX, y: boxY, width: 40, height: 20, color: `rgb(${boxColor})` });
        }
        
        const ballsToRemove: number[] = [];
        const newBalls: any[] = [];

        state.balls.forEach((ball, index) => {
            ball.x += ball.vx;
            ball.y += ball.vy;

            // Wall collision
            if(ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) ball.vx *= -1;
            // Top wall collision
            if(ball.y - ball.radius < 0) ball.vy *= -1;
            
            // Paddle collision
            if(ball.y + ball.radius > state.paddle.y && 
               ball.y - ball.radius < state.paddle.y + state.paddle.height && 
               ball.x > state.paddle.x && 
               ball.x < state.paddle.x + state.paddle.width &&
               ball.vy > 0) // Only collide when moving down
            {
                ball.y = state.paddle.y - ball.radius;
                ball.vy *= -1.05; // Increase speed

                // Change angle based on where it hit the paddle
                let collidePoint = ball.x - (state.paddle.x + state.paddle.width / 2);
                collidePoint = collidePoint / (state.paddle.width / 2); // Normalize to -1 to 1
                const maxAngleEffect = 5;
                ball.vx = collidePoint * maxAngleEffect;
            }
            
            // Bottom wall (game over for this ball)
            if(ball.y - ball.radius > canvas.height) {
                ballsToRemove.push(index);
            }

            // Box collision
            for (let i = state.boxes.length - 1; i >= 0; i--) {
                const box = state.boxes[i];
                if (ball.x + ball.radius > box.x && ball.x - ball.radius < box.x + box.width &&
                    ball.y + ball.radius > box.y && ball.y - ball.radius < box.y + box.height) {
                    
                    state.boxes.splice(i, 1);
                    
                    const boxCenterX = box.x + box.width / 2;
                    const boxCenterY = box.y + box.height / 2;
                    const dx = ball.x - boxCenterX;
                    const dy = ball.y - boxCenterY;

                    const overlapX = (box.width / 2 + ball.radius) - Math.abs(dx);
                    const overlapY = (box.height / 2 + ball.radius) - Math.abs(dy);

                    if (overlapX < overlapY) {
                        // Horizontal collision
                        ball.vx *= -1;
                        // Reposition ball
                        ball.x += dx > 0 ? overlapX : -overlapX;
                    } else {
                        // Vertical collision
                        ball.vy *= -1;
                        // Reposition ball
                        ball.y += dy > 0 ? overlapY : -overlapY;
                    }
                    
                    newBalls.push({ x: ball.x, y: ball.y, vx: -ball.vx, vy: ball.vy, radius: ball.radius, color: ball.color });
                    break; 
                }
            }
        });

        for (let i = ballsToRemove.length - 1; i >= 0; i--) {
            state.balls.splice(ballsToRemove[i], 1);
        }
        state.balls.push(...newBalls);

        // --- DRAW LOGIC ---
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        state.balls.forEach(ball => {
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
            ctx.fillStyle = ball.color;
            ctx.fill();
            ctx.closePath();
        });
        state.boxes.forEach(box => {
            ctx.fillStyle = box.color;
            ctx.fillRect(box.x, box.y, box.width, box.height);
        });
        ctx.fillStyle = state.paddle.color;
        ctx.fillRect(state.paddle.x, state.paddle.y, state.paddle.width, state.paddle.height);

        // --- STATE UPDATE & LOOP ---
        if (state.balls.length === 0 && state.isGameRunning) {
            stopGame(currentTime);
        } else {
            gameLoopRef.current = requestAnimationFrame(gameLoop);
        }
    };
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [isBreakTime, startBreakTimer, stopGame]);

  useEffect(() => {
    startGame();

    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleMove = (e: MouseEvent | TouchEvent) => {
        if (!gameState.current.isGameRunning) return;
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        if (!rect) return;
        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        const mouseX = clientX - rect.left;
        gameState.current.paddle.x = Math.max(0, Math.min(canvas.width - gameState.current.paddle.width, mouseX - gameState.current.paddle.width / 2));
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove, { passive: false });

    return () => {
        gameState.current.isGameRunning = false;
        if (gameLoopRef.current) {
            cancelAnimationFrame(gameLoopRef.current);
        }
        canvas.removeEventListener('mousemove', handleMove);
        canvas.removeEventListener('touchmove', handleMove);
        stopBreakTimer();
    };
  }, [startGame, stopBreakTimer]);

  return (
    <section className="text-center relative">
      <h2 className="text-3xl font-bold" style={{ color: `rgb(var(--color-text-primary))` }}>Multi-Bolas</h2>
      {isBreakTime && <p className="text-5xl font-mono my-2" style={{ color: `rgb(var(--color-text-secondary))` }}>{breakFormattedTime}</p>}
      <p className="text-lg mb-2">Tempo: <span className="font-bold" style={{ color: `rgb(var(--color-game2))` }}>{time.toFixed(2)}</span>s | Recorde: <span className="font-bold" style={{ color: `rgb(var(--color-game2))` }}>{record.toFixed(2)}</span>s</p>
      <canvas ref={canvasRef} width="320" height="400" className="rounded-lg shadow-inner bg-slate-800 mx-auto"></canvas>
      {gameOver && (
         <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center rounded-lg">
             <div className="text-white text-center p-6">
                <h3 className="text-3xl font-bold mb-3">Fim de Jogo!</h3>
                <p className="text-xl mb-2">Seu tempo: <span className="font-bold" style={{ color: `rgb(var(--color-game2))` }}>{time.toFixed(2)}</span>s</p>
                <AnimatedButton onClick={startGame} className="mt-4 text-white font-bold py-2 px-6 rounded-full transition-all duration-150 ease-in-out active:scale-95 active:brightness-90" style={{ backgroundColor: `rgb(var(--color-game2))` }}>Jogar Novamente</AnimatedButton>
             </div>
         </div>
      )}
       <AnimatedButton onClick={onBack} className="w-full text-white font-bold py-2 px-4 rounded-full transition-all duration-150 ease-in-out mt-4 active:scale-95 active:brightness-90" style={{ backgroundColor: `rgb(var(--color-neutral))` }}>Voltar para Jogos</AnimatedButton>
    </section>
  );
};

export default MultiBallGame;