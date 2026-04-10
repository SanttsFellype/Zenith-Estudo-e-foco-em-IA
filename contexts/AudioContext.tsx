
import React, { createContext, useState, useRef, useEffect, ReactNode, useCallback, useContext } from 'react';

// Royalty-free music from Chosic.com
const MUSIC_SRC = 'https://www.chosic.com/wp-content/uploads/2022/01/tree-of-life-cinematic-background-music-for-videos.mp3';

interface AudioContextType {
  isPlaying: boolean;
  volume: number;
  togglePlay: () => void;
  setVolume: (volume: number) => void;
  playMusic: () => void;
}

export const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(() => {
    const savedVolume = localStorage.getItem('zenith-volume');
    return savedVolume ? parseFloat(savedVolume) : 0.5;
  });
  // This state tracks if the audio has been successfully started by the user at least once.
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    if (!audioRef.current) {
        audioRef.current = new Audio(MUSIC_SRC);
        audioRef.current.loop = true;
    }
    
    const audio = audioRef.current;
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, []);
  
  useEffect(() => {
      if(audioRef.current) {
          audioRef.current.volume = volume;
          localStorage.setItem('zenith-volume', volume.toString());
      }
  }, [volume]);

  const playMusic = useCallback(() => {
    if (audioRef.current && audioRef.current.paused) {
      const promise = audioRef.current.play();
      if (promise !== undefined) {
        promise.then(() => {
          // If autoplay succeeds, we consider the audio unlocked.
          setIsUnlocked(true);
        }).catch(() => {
          // Autoplay was prevented by the browser. A user gesture is needed.
          // State remains unlocked=false.
        });
      }
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        const promise = audioRef.current.play();
        if (promise !== undefined) {
          promise.then(() => {
            // The first successful user-initiated play unlocks the audio context.
            if (!isUnlocked) {
              setIsUnlocked(true);
            }
          }).catch(error => {
            console.error("Audio play failed on user toggle:", error);
          });
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [isUnlocked]);

  const setVolume = useCallback((newVolume: number) => {
    setVolumeState(newVolume);
  }, []);
  
  const value = { isPlaying, volume, togglePlay, setVolume, playMusic };

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};