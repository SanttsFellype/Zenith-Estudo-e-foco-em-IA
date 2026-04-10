import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import AnimatedButton from './AnimatedButton';
import AudioControls from './AudioControls';

interface CustomizationSectionProps {
  onBack: () => void;
}

const CustomizationSection: React.FC<CustomizationSectionProps> = ({ onBack }) => {
  const { availableThemes, setTheme, theme: currentTheme, themeMode, toggleThemeMode } = useContext(ThemeContext);

  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold mb-4" style={{ color: `rgb(var(--color-text-primary))` }}>Personalize sua Experiência</h2>
      
      <div className="flex justify-between items-center mb-6 p-3 rounded-lg" style={{ backgroundColor: 'rgba(var(--color-neutral), 0.1)' }}>
        <label htmlFor="theme-toggle" className="font-semibold cursor-pointer" style={{ color: `rgb(var(--color-text-secondary))` }}>
            Modo {themeMode === 'light' ? 'Claro' : 'Escuro'}
        </label>
        <button
            id="theme-toggle"
            onClick={toggleThemeMode}
            className={`w-14 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent`}
            style={{ 
              backgroundColor: themeMode === 'light' ? `rgb(var(--color-accent))` : 'rgb(55, 65, 81)', /* gray-700 */
              borderColor: `rgb(var(--color-accent))`
            }}
            aria-label={`Mudar para modo ${themeMode === 'light' ? 'escuro' : 'claro'}`}
        >
            <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ease-in-out flex items-center justify-center text-xs ${themeMode === 'dark' ? 'translate-x-7' : ''}`}>
               {themeMode === 'light' ? '☀️' : '🌙'}
            </div>
        </button>
      </div>

      <AudioControls />

      <p className="mb-4 mt-6" style={{ color: `rgb(var(--color-text-secondary))` }}>Selecione um tema para alterar a aparência do aplicativo.</p>

      <div className="grid grid-cols-2 gap-4 max-h-60 overflow-y-auto pr-2">
        {availableThemes.map((themeOption) => (
          <AnimatedButton
            key={themeOption.id}
            onClick={() => setTheme(themeOption.id)}
            className={`relative rounded-lg overflow-hidden shadow-md transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 ${currentTheme.id === themeOption.id ? 'ring-4' : 'ring-0'}`}
            style={{ borderColor: `rgb(var(--color-accent))`, padding: 0 }}
          >
            <img src={themeOption.imageUrl} alt={themeOption.name} className="w-full h-24 object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-2">
              <p className="text-white text-xs font-bold">{themeOption.name}</p>
            </div>
          </AnimatedButton>
        ))}
      </div>

      <AnimatedButton
        onClick={onBack}
        className="w-full text-white font-bold py-2 px-4 rounded-full transition-all duration-150 ease-in-out mt-8 active:scale-95 active:brightness-90"
        style={{ backgroundColor: `rgb(var(--color-neutral))` }}
      >
        Voltar
      </AnimatedButton>
    </section>
  );
};

export default CustomizationSection;