import React from 'react';
import { Section } from '../types';
import { useTimer } from '../hooks/useTimer';
import { BREAK_DURATION_SECONDS } from '../constants';
import AnimatedButton from './AnimatedButton';

interface GameMenuSectionProps {
  navigateTo: (section: Section) => void;
  onBreakEnd: () => void;
  onBack: () => void;
  isBreakTime: boolean;
}

const GameMenuSection: React.FC<GameMenuSectionProps> = ({ navigateTo, onBreakEnd, onBack, isBreakTime }) => {
  const { formattedTime } = useTimer(BREAK_DURATION_SECONDS, onBreakEnd);

  return (
    <section className="text-center space-y-4">
      {isBreakTime ? (
        <>
          <h2 className="text-3xl font-bold" style={{ color: `rgb(var(--color-text-primary))` }}>Hora de Relaxar!</h2>
          <p className="text-5xl font-mono my-4" style={{ color: `rgb(var(--color-text-secondary))` }}>{formattedTime}</p>
          <p className="mb-6" style={{ color: `rgb(var(--color-text-secondary))` }}>Seu tempo de descanso. Escolha um jogo!</p>
        </>
      ) : (
        <>
          <h2 className="text-3xl font-bold" style={{ color: `rgb(var(--color-text-primary))` }}>Jogos</h2>
          <p className="mb-6" style={{ color: `rgb(var(--color-text-secondary))` }}>Escolha um jogo para se divertir.</p>
        </>
      )}
      <AnimatedButton 
        onClick={() => navigateTo(Section.Basketball)}
        className="w-full text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90"
        style={{ backgroundColor: `rgb(var(--color-game1))` }}
      >
        Basquete
      </AnimatedButton>
      <AnimatedButton 
        onClick={() => navigateTo(Section.MultiBall)}
        className="w-full text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90"
        style={{ backgroundColor: `rgb(var(--color-game2))` }}
      >
        Multi-Bolas
      </AnimatedButton>
      <AnimatedButton 
        onClick={() => navigateTo(Section.MemoryGame)}
        className="w-full text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90"
        style={{ backgroundColor: `rgb(var(--color-accent))` }}
      >
        Jogo da Memória
      </AnimatedButton>
      {!isBreakTime && (
        <AnimatedButton 
          onClick={onBack}
          className="w-full text-white font-bold py-2 px-4 rounded-full transition-all duration-150 ease-in-out mt-4 active:scale-95 active:brightness-90"
          style={{ backgroundColor: `rgb(var(--color-neutral))` }}
        >
          Voltar
        </AnimatedButton>
      )}
    </section>
  );
};

export default GameMenuSection;