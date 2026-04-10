import React, { useContext } from 'react';
import { Section } from '../types';
import AnimatedButton from './AnimatedButton';
import { ThemeContext } from '../contexts/ThemeContext';
import InstallButton from './InstallButton';
import ShareButton from './ShareButton';

interface MainMenuProps {
  navigateTo: (section: Section) => void;
  onTestGames: () => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ navigateTo, onTestGames }) => {

  return (
    <section className="space-y-4 text-center">
      <div className="flex items-center justify-center mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-16 w-16 mr-3"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="12" style={{ fill: `rgb(var(--color-primary))` }} />
          <path
            d="M21 4H8.25l7.5 8.25L3.75 20h12"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: `rgb(var(--color-text-on-primary))` }}
            fill="none"
          />
        </svg>
        <h1 className="text-5xl font-bold" style={{ color: `rgb(var(--color-text-primary))` }}>Zenith</h1>
      </div>
      <AnimatedButton 
        onClick={() => navigateTo(Section.Breathe)}
        className="w-full font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90"
        style={{ 
          backgroundColor: `rgb(var(--color-primary))`, 
          color: `rgb(var(--color-text-on-primary))`
        }}
      >
        Atividade de Respiração
      </AnimatedButton>
      <AnimatedButton 
        onClick={() => navigateTo(Section.StudyLevel)}
        className="w-full font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90"
        style={{ 
          backgroundColor: `rgb(var(--color-secondary))`, 
          color: `rgb(var(--color-text-on-primary))`
        }}
      >
        Estudos com IA (Pomodoro)
      </AnimatedButton>
       <AnimatedButton 
        onClick={onTestGames}
        className="w-full font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90"
        style={{ 
          backgroundColor: `rgb(var(--color-success))`, 
          color: `rgb(var(--color-text-on-primary))`
        }}
      >
        Testar Jogos
      </AnimatedButton>
       <AnimatedButton 
        onClick={() => navigateTo(Section.Customization)}
        className="w-full font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90"
        style={{ 
          backgroundColor: `rgb(var(--color-accent))`, 
          color: `rgb(var(--color-text-on-primary))`
        }}
      >
        Personalizar
      </AnimatedButton>
      <AnimatedButton 
        onClick={() => navigateTo(Section.Presentation)}
        className="w-full font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90 mb-4"
        style={{ 
          backgroundColor: `rgb(var(--color-neutral))`, 
          color: `rgb(var(--color-text-on-primary))`
        }}
      >
        Apresentação do App
      </AnimatedButton>
      
      <div className="flex space-x-2 pt-2">
        <div className="w-1/2">
          <InstallButton />
        </div>
        <div className="w-1/2">
          <ShareButton />
        </div>
      </div>
    </section>
  );
};

export default MainMenu;