import React, { useState } from 'react';
import AnimatedButton from './AnimatedButton';

interface BreatheSectionProps {
  onBack: () => void;
}

const BreatheSection: React.FC<BreatheSectionProps> = ({ onBack }) => {
  const [isBreathing, setIsBreathing] = useState(false);

  return (
    <section className="text-center flex flex-col items-center justify-center space-y-6">
      <h2 className="text-3xl font-bold" style={{ color: `rgb(var(--color-text-primary))` }}>Respire e Relaxe</h2>
      <div 
        className={`w-48 h-48 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg transition-all duration-500 ${isBreathing ? 'breathe-animation' : 'bg-cyan-300'}`}
        style={{ animationPlayState: isBreathing ? 'running' : 'paused' }}
      >
        Inspire / Expire
      </div>
      <p style={{ color: `rgb(var(--color-text-secondary))` }}>Siga o ritmo do círculo para uma respiração consciente.</p>
      <AnimatedButton 
        onClick={() => setIsBreathing(!isBreathing)}
        className="w-full text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90"
        style={{ backgroundColor: `rgb(var(--color-success))` }}
      >
        {isBreathing ? 'Pausar' : 'Começar'}
      </AnimatedButton>
      <AnimatedButton 
        onClick={onBack}
        className="w-full text-white font-bold py-2 px-4 rounded-full transition-all duration-150 ease-in-out active:scale-95 active:brightness-90"
        style={{ backgroundColor: `rgb(var(--color-neutral))` }}
      >
        Voltar
      </AnimatedButton>
    </section>
  );
};

export default BreatheSection;