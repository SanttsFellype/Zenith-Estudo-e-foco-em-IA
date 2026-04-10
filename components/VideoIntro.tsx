import React, { useEffect } from 'react';

interface VideoIntroProps {
  onComplete: () => void;
}

const VideoIntro: React.FC<VideoIntroProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000); // 3 seconds for the intro

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-96 animate-fadeInScaleUp">
      <div className="flex items-center justify-center mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-20 w-20 mr-4"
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
        <h1 className="text-6xl font-bold" style={{ color: `rgb(var(--color-text-primary))` }}>Zenith</h1>
      </div>
    </div>
  );
};

export default VideoIntro;