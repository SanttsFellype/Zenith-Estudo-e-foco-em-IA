import React, { useState, useEffect, useCallback } from 'react';
import { useTimer } from '../hooks/useTimer';
import { BREAK_DURATION_SECONDS } from '../constants';
import AnimatedButton from './AnimatedButton';

// Game constants
const ICONS = ['☀️', '🌙', '⭐', '❤️', '⚡', '☁️', '☂️', '❄️', '☘️', '⛵', '⚽', '🔑'];
const DIFFICULTIES = {
  'Fácil': { pairs: 4, grid: 'grid-cols-4' },
  'Médio': { pairs: 6, grid: 'grid-cols-4' },
  'Difícil': { pairs: 8, grid: 'grid-cols-4' },
};
type Difficulty = keyof typeof DIFFICULTIES;

interface CardData {
  id: number;
  content: string;
  isMatched: boolean;
}

interface MemoryGameProps {
  onBack: () => void;
  onBreakEnd: () => void;
  isBreakTime: boolean;
}

const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
};

const MemoryGame: React.FC<MemoryGameProps> = ({ onBack, onBreakEnd, isBreakTime }) => {
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [cards, setCards] = useState<CardData[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [shakingIndices, setShakingIndices] = useState<number[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [gameTime, setGameTime] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);
  const [isGameWon, setIsGameWon] = useState(false);

  const handleBreakEnd = useCallback(() => {
    alert('Tempo de descanso esgotado! De volta aos estudos.');
    onBreakEnd();
  }, [onBreakEnd]);

  const breakTimer = useTimer(BREAK_DURATION_SECONDS, handleBreakEnd);

  // Game Timer
  useEffect(() => {
    let interval: number | undefined;
    if (isGameActive && !isGameWon) {
      interval = window.setInterval(() => {
        setGameTime(prevTime => prevTime + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isGameActive, isGameWon]);
  
  // Check for win condition
  useEffect(() => {
    if (cards.length > 0 && cards.every(card => card.isMatched)) {
      setIsGameWon(true);
      setIsGameActive(false);
    }
  }, [cards]);

  // Check for matches
  useEffect(() => {
    if (flippedIndices.length === 2) {
      setIsChecking(true);
      const [firstIndex, secondIndex] = flippedIndices;
      const firstCard = cards[firstIndex];
      const secondCard = cards[secondIndex];

      if (firstCard.content === secondCard.content) {
        setCards(prevCards =>
          prevCards.map(card =>
            card.content === firstCard.content ? { ...card, isMatched: true } : card
          )
        );
        setFlippedIndices([]);
        setIsChecking(false);
      } else {
        setShakingIndices([firstIndex, secondIndex]);
        setTimeout(() => {
          setFlippedIndices([]);
          setShakingIndices([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  }, [flippedIndices, cards]);

  const startGame = useCallback((level: Difficulty) => {
    const numPairs = DIFFICULTIES[level].pairs;
    const iconsForGame = ICONS.slice(0, numPairs);
    const pairedIcons = [...iconsForGame, ...iconsForGame];
    const shuffledCards = pairedIcons
      .map((content, index) => ({ id: index, content, isMatched: false }))
      .sort(() => Math.random() - 0.5);
    
    setDifficulty(level);
    setCards(shuffledCards);
    setFlippedIndices([]);
    setShakingIndices([]);
    setIsChecking(false);
    setGameTime(0);
    setIsGameWon(false);
    setIsGameActive(true);
    if (isBreakTime) {
      breakTimer.start();
    }
  }, [isBreakTime, breakTimer]);

  const handleCardClick = useCallback((index: number) => {
    if (isChecking || flippedIndices.includes(index) || cards[index].isMatched) {
      return;
    }
    setFlippedIndices(prev => [...prev, index]);
  }, [isChecking, flippedIndices, cards]);
  
  const resetGame = useCallback(() => {
      if (difficulty) {
          startGame(difficulty);
      }
  }, [difficulty, startGame]);

  if (!difficulty) {
    return (
      <section className="text-center space-y-4">
        <h2 className="text-3xl font-bold" style={{ color: `rgb(var(--color-text-primary))` }}>Jogo da Memória</h2>
        <p className="mb-6" style={{ color: `rgb(var(--color-text-secondary))` }}>Escolha um nível de dificuldade.</p>
        {(Object.keys(DIFFICULTIES) as Difficulty[]).map(level => (
          <AnimatedButton
            key={level}
            onClick={() => startGame(level)}
            className="w-full text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90"
            style={{ backgroundColor: `rgb(var(--color-accent))` }}
          >
            {level}
          </AnimatedButton>
        ))}
        <AnimatedButton onClick={onBack} className="w-full text-white font-bold py-2 px-4 rounded-full transition-all duration-150 ease-in-out mt-4 active:scale-95 active:brightness-90" style={{ backgroundColor: `rgb(var(--color-neutral))` }}>Voltar</AnimatedButton>
      </section>
    );
  }

  return (
    <section className="text-center relative">
      <h2 className="text-3xl font-bold" style={{ color: `rgb(var(--color-text-primary))` }}>Jogo da Memória</h2>
      {isBreakTime && <p className="text-5xl font-mono my-2" style={{ color: `rgb(var(--color-text-secondary))` }}>{breakTimer.formattedTime}</p>}
      <div className="flex justify-between items-center my-2">
        <span className="font-semibold" style={{ color: `rgb(var(--color-text-secondary))` }}>{difficulty}</span>
        <span className="font-bold text-lg" style={{ color: `rgb(var(--color-accent))` }}>{formatTime(gameTime)}</span>
      </div>

      <div className={`grid ${DIFFICULTIES[difficulty].grid} gap-3 h-80`}>
        {cards.map((card, index) => (
          <div key={card.id} className="perspective" onClick={() => handleCardClick(index)}>
            <div className={`memory-card ${flippedIndices.includes(index) || card.isMatched ? 'is-flipped' : ''} ${card.isMatched ? 'is-matched' : ''} ${shakingIndices.includes(index) ? 'shake' : ''}`}>
              <div className="card-face card-back bg-slate-300" style={{ backgroundColor: `rgba(var(--color-neutral), 0.3)` }}></div>
              <div className="card-face card-front bg-slate-100 text-3xl" style={{ backgroundColor: `rgba(var(--color-accent), 0.3)` }}>
                {card.content}
              </div>
            </div>
          </div>
        ))}
      </div>
      
       {isGameWon && (
         <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center rounded-lg">
             <div className="text-white text-center p-6">
                <h3 className="text-3xl font-bold mb-3">Você Venceu!</h3>
                <p className="text-xl mb-2">Seu tempo: <span className="font-bold" style={{ color: `rgb(var(--color-accent))` }}>{formatTime(gameTime)}</span></p>
                <AnimatedButton onClick={resetGame} className="mt-4 text-white font-bold py-2 px-6 rounded-full transition-all duration-150 ease-in-out active:scale-95 active:brightness-90" style={{ backgroundColor: `rgb(var(--color-accent))` }}>Jogar Novamente</AnimatedButton>
             </div>
         </div>
      )}

      <AnimatedButton onClick={onBack} className="w-full text-white font-bold py-2 px-4 rounded-full transition-all duration-150 ease-in-out mt-4 active:scale-95 active:brightness-90" style={{ backgroundColor: `rgb(var(--color-neutral))` }}>Voltar para Jogos</AnimatedButton>
    </section>
  );
};

export default MemoryGame;