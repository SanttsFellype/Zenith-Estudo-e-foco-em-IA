import React from 'react';
import { useAudio } from '../contexts/AudioContext';
import AnimatedButton from './AnimatedButton';

const AudioControls: React.FC = () => {
  const { isPlaying, volume, togglePlay, setVolume } = useAudio();

  return (
    <div className="mt-6 p-3 rounded-lg" style={{ backgroundColor: 'rgba(var(--color-neutral), 0.1)' }}>
      <h3 className="font-semibold mb-3 text-left" style={{ color: `rgb(var(--color-text-secondary))` }}>
        Música de Fundo
      </h3>
      <div className="flex items-center space-x-4">
        <AnimatedButton
          onClick={togglePlay}
          className="w-12 h-12 flex items-center justify-center rounded-full transition-all duration-150 ease-in-out active:scale-95 active:brightness-90 text-2xl"
          style={{ backgroundColor: `rgb(var(--color-secondary))`, color: `rgb(var(--color-text-on-primary))` }}
          aria-label={isPlaying ? "Pausar música" : "Tocar música"}
        >
          {isPlaying ? '⏸️' : '▶️'}
        </AnimatedButton>
        <div className="flex-1 flex items-center space-x-2">
          <span className="text-xl">🔉</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            aria-label="Volume da música"
            style={{ 
                accentColor: `rgb(var(--color-secondary))`,
                backgroundColor: 'rgba(var(--color-neutral), 0.3)'
            }}
          />
          <span className="text-xl">🔊</span>
        </div>
      </div>
    </div>
  );
};

export default AudioControls;