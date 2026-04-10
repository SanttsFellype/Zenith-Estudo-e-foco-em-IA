import React, { useState, useContext } from 'react';
import { StudyLevel } from '../types';
import { ThemeContext } from '../contexts/ThemeContext';
import AnimatedButton from './AnimatedButton';

interface StudyLevelSectionProps {
  onLevelSelect: (level: StudyLevel) => void;
  onHistoryClick: () => void;
  onBack: () => void;
}

const StudyLevelSection: React.FC<StudyLevelSectionProps> = ({ onLevelSelect, onHistoryClick, onBack }) => {
  const [selectedLevel, setSelectedLevel] = useState<StudyLevel | null>(null);
  const { theme } = useContext(ThemeContext);
  const levels: StudyLevel[] = ['Fundamental', 'Médio', 'Superior', 'Avançado'];

  const handleSelectAndProceed = (level: StudyLevel) => {
    onLevelSelect(level);
  };
  
  return (
    <section className="text-center space-y-4">
      <h2 className="text-3xl font-bold mb-2" style={{ color: `rgb(var(--color-text-primary))` }}>Selecione o Nível</h2>
      <p className="mb-4" style={{ color: `rgb(var(--color-text-secondary))` }}>
        Nível selecionado: <span className="font-bold text-lg" style={{ color: `rgb(var(--color-secondary))` }}>{selectedLevel || 'Nenhum'}</span>
      </p>
      <div className="grid grid-cols-2 gap-4">
        {levels.map(level => (
          <AnimatedButton 
            key={level}
            onClick={() => {
              setSelectedLevel(level);
              handleSelectAndProceed(level);
            }}
            className={`p-4 rounded-lg font-semibold transition-all duration-200 shadow-md transform active:scale-95 active:brightness-90 ${selectedLevel === level ? 'scale-105' : 'bg-slate-200 hover:brightness-95 text-slate-800'}`}
            style={selectedLevel === level ? {
              backgroundColor: `rgb(var(--color-secondary))`,
              color: `rgb(var(--color-text-on-primary))`
            } : {}}
          >
            {level}
          </AnimatedButton>
        ))}
      </div>
       <AnimatedButton 
        onClick={onHistoryClick}
        className="w-full font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out mt-4 transform active:scale-95 active:brightness-90"
        style={{ 
          backgroundColor: `rgb(var(--color-primary))`,
          color: `rgb(var(--color-text-on-primary))`
        }}
        >
          Ver Histórico de Estudos
        </AnimatedButton>
      <AnimatedButton 
        onClick={onBack}
        className="w-full text-white font-bold py-2 px-4 rounded-full transition-all duration-150 ease-in-out mt-4 active:scale-95 active:brightness-90"
        style={{ backgroundColor: `rgb(var(--color-neutral))` }}
      >
        Voltar
      </AnimatedButton>
    </section>
  );
};

export default StudyLevelSection;