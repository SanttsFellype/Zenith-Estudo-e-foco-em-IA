import React, { useRef, useEffect, useState, useContext, useCallback } from 'react';
import { useTimer } from '../hooks/useTimer';
import { BREAK_DURATION_SECONDS } from '../constants';
import { ThemeContext } from '../contexts/ThemeContext';
import AnimatedButton from './AnimatedButton';

interface BasketballGameProps {
  onBack: () => void;
  onBreakEnd: () => void;
  isBreakTime: boolean;
}

const BasketballGame: React.FC<BasketballGameProps> = ({ onBack, onBreakEnd, isBreakTime }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const gameLoopRef = useRef<number | null>(null);
  const gameState = useRef({
    ball: { x: 0, y: 0, radius: 15, color: '', vx: 0, vy: 0, gravity: 0.15, isResting: true },
    isDragging: false,
    dragStart: { x: 0, y: 0 },
    hasPassedHoop: false,
    isRunning: true,
  });
  const { theme } = useContext(ThemeContext);
  
  const handleBreakEnd = useCallback(() => {
    alert('Tempo de descanso esgotado! De volta aos estudos.');
    onBreakEnd();
  }, [onBreakEnd]);

  const breakTimer = useTimer(BREAK_DURATION_SECONDS, handleBreakEnd);

  useEffect(() => {
    if (isBreakTime) {
      breakTimer.start();
    }
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const state = gameState.current;
    state.isRunning = true;

    const BOUNCINESS = 0.7;
    const GRAVITY = 0.15;
    const VELOCITY_MULTIPLIER = 0.07;

    const ballColor = getComputedStyle(document.documentElement).getPropertyValue('--color-game1').trim();

    state.ball = { x: canvas.width / 2, y: canvas.height - 30, radius: 15, color: `rgb(${ballColor})`, vx: 0, vy: 0, gravity: GRAVITY, isResting: true };
    state.isDragging = false;
    state.dragStart = { x: 0, y: 0 };
    state.hasPassedHoop = false;

    const drawHoop = () => {
        const boardWidth = 80;
        const boardHeight = 60;
        const boardX = canvas.width / 2 - boardWidth / 2;
        const boardY = 20;
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(boardX, boardY, boardWidth, boardHeight);
        ctx.fillStyle = '#000000';
        const hoopY = boardY + boardHeight - 5;
        const hoopX = canvas.width / 2 - 25;
        const hoopWidth = 50;
        ctx.fillRect(hoopX, hoopY, hoopWidth, 5);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(hoopX, hoopY + 5);
        ctx.lineTo(hoopX + 5, hoopY + 20);
        ctx.lineTo(hoopX + hoopWidth - 5, hoopY + 20);
        ctx.lineTo(hoopX + hoopWidth, hoopY + 5);
        ctx.stroke();
    };

    const drawBall = () => {
        const { ball } = state;
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fillStyle = ball.color;
        ctx.fill();
        ctx.closePath();
    };

    const updateBall = () => {
        const { ball } = state;
        const ballPreviousY = ball.y;
        if (!ball.isResting) {
            ball.x += ball.vx;
            ball.y += ball.vy;
            ball.vy += ball.gravity;
        }

        // Floor collision with bouncing
        if (ball.y + ball.radius > canvas.height) {
            ball.y = canvas.height - ball.radius;
            ball.vy *= -BOUNCINESS;
            ball.vx *= 0.95; // Add some friction

            // Rest the ball if bounce is negligible
            if (Math.abs(ball.vy) < 1.5 && ball.y + ball.radius >= canvas.height - 1) {
                ball.isResting = true;
                ball.vy = 0;
                ball.vx = 0;
            }
        }
        
        // Wall collision
        if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
            ball.vx *= -BOUNCINESS;
            ball.x = ball.x - ball.radius < 0 ? ball.radius : canvas.width - ball.radius;
        }

        // Score detection
        const hoopY = 20 + 60 - 5;
        const hoopX = canvas.width / 2 - 25;
        const hoopWidth = 50;
        if (ball.x > hoopX && ball.x < hoopX + hoopWidth && ballPreviousY < hoopY && ball.y >= hoopY && !state.hasPassedHoop) {
            setScore(s => s + 1);
            state.hasPassedHoop = true;
        }
        if (ball.y > hoopY + ball.radius) state.hasPassedHoop = false;
    };

    const gameLoop = () => {
        if (!state.isRunning) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawHoop();
        updateBall();
        drawBall();
        gameLoopRef.current = requestAnimationFrame(gameLoop);
    };
    
    gameLoop();

    // Event Listeners
    const handleDragStart = (e: MouseEvent | TouchEvent) => {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        if (state.ball.isResting && Math.hypot(x - state.ball.x, y - state.ball.y) < state.ball.radius * 2) {
            state.isDragging = true;
            state.dragStart = { x, y };
        }
    };

    const handleDragEnd = (e: MouseEvent | TouchEvent) => {
         if (!state.isDragging) return;
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const clientX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX;
        const clientY = 'changedTouches' in e ? e.changedTouches[0].clientY : e.clientY;
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        
        state.ball.isResting = false;
        state.ball.vx = (state.dragStart.x - x) * VELOCITY_MULTIPLIER;
        state.ball.vy = (state.dragStart.y - y) * VELOCITY_MULTIPLIER;
        state.isDragging = false;
    };

    canvas.addEventListener('mousedown', handleDragStart);
    canvas.addEventListener('touchstart', handleDragStart, { passive: false });
    window.addEventListener('mouseup', handleDragEnd);
    window.addEventListener('touchend', handleDragEnd);

    return () => {
        state.isRunning = false;
        if (gameLoopRef.current) {
            cancelAnimationFrame(gameLoopRef.current);
        }
        canvas.removeEventListener('mousedown', handleDragStart);
        canvas.removeEventListener('touchstart', handleDragStart);
        window.removeEventListener('mouseup', handleDragEnd);
        window.removeEventListener('touchend', handleDragEnd);
        breakTimer.stop();
    };
  }, [isBreakTime, breakTimer]);

  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold" style={{ color: `rgb(var(--color-text-primary))` }}>Basquete</h2>
       {isBreakTime && <p className="text-5xl font-mono my-2" style={{ color: `rgb(var(--color-text-secondary))` }}>{breakTimer.formattedTime}</p>}
      <p className="text-lg mb-2">Pontos: <span className="font-bold" style={{ color: `rgb(var(--color-game1))` }}>{score}</span></p>
      <canvas ref={canvasRef} width="320" height="400" className="rounded-lg shadow-inner bg-sky-200 mx-auto"></canvas>
      <AnimatedButton onClick={onBack} className="w-full text-white font-bold py-2 px-4 rounded-full transition-all duration-150 ease-in-out mt-4 active:scale-95 active:brightness-90" style={{ backgroundColor: `rgb(var(--color-neutral))` }}>Voltar para Jogos</AnimatedButton>
    </section>
  );
};

export default BasketballGame;