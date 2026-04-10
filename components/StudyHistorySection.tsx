import React, { useState, useEffect } from 'react';
import { HistoryEntry } from '../types';
import AnimatedButton from './AnimatedButton';

interface StudyHistorySectionProps {
  onBack: () => void;
}

const StudyHistorySection: React.FC<StudyHistorySectionProps> = ({ onBack }) => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const storedHistory = localStorage.getItem('studyHistory');
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);
  
  const clearHistory = () => {
    if (window.confirm('Tem certeza que deseja limpar todo o histórico de estudos?')) {
        localStorage.removeItem('studyHistory');
        setHistory([]);
    }
  }

  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold mb-4" style={{ color: `rgb(var(--color-text-primary))` }}>Histórico de Estudos</h2>
      <div className="space-y-2 mb-4 text-left max-h-80 overflow-y-auto pr-2">
        {history.length > 0 ? (
          history.map((item, index) => (
            <div key={index} className="bg-slate-100 p-3 rounded-lg flex justify-between items-center">
                <div>
                    <span className="font-bold text-gray-800">{item.topic}</span>
                    <span className="text-gray-500 text-xs ml-2">({item.level})</span>
                </div>
                <span className="text-gray-400 text-xs">{new Date(item.date).toLocaleDateString()}</span>
            </div>
          ))
        ) : (
          <p className="text-center py-4" style={{ color: `rgb(var(--color-text-secondary))` }}>Nenhum estudo recente. Comece um novo!</p>
        )}
      </div>
      {history.length > 0 && (
          <AnimatedButton 
            onClick={clearHistory}
            className="w-full text-white font-bold py-2 px-4 rounded-full transition-all duration-150 ease-in-out mb-4 active:scale-95 active:brightness-90"
            style={{ backgroundColor: `rgb(var(--color-danger))` }}
          >
            Limpar Histórico
          </AnimatedButton>
      )}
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

export default StudyHistorySection;