import React, { useState, useCallback, useContext } from 'react';
import { Section, StudyLevel } from './types';
import MainMenu from './components/MainMenu';
import BreatheSection from './components/BreatheSection';
import StudyLevelSection from './components/StudyLevelSection';
import StudySection from './components/StudySection';
import StudyHistorySection from './components/StudyHistorySection';
import GameMenuSection from './components/GameMenuSection';
import BasketballGame from './components/BasketballGame';
import MultiBallGame from './components/MultiBallGame';
import MemoryGame from './components/MemoryGame';
import CustomizationSection from './components/CustomizationSection';
import { ThemeContext } from './contexts/ThemeContext';
import VideoIntro from './components/VideoIntro';
import Presentation from './components/Presentation';

function App() {
  const [currentSection, setCurrentSection] = useState<Section>(Section.VideoIntro);
  const [selectedStudyLevel, setSelectedStudyLevel] = useState<StudyLevel | null>(null);
  const [isBreakMode, setIsBreakMode] = useState(false);
  const { theme } = useContext(ThemeContext);

  const navigateTo = useCallback((section: Section) => {
    setCurrentSection(section);
  }, []);

  const handleIntroComplete = useCallback(() => {
    navigateTo(Section.MainMenu);
  }, [navigateTo]);

  const handleLevelSelect = useCallback((level: StudyLevel) => {
    setSelectedStudyLevel(level);
    navigateTo(Section.Study);
  }, [navigateTo]);

  const startBreak = useCallback(() => {
    setIsBreakMode(true);
    navigateTo(Section.GameMenu);
  }, [navigateTo]);

  const endBreak = useCallback(() => {
    setIsBreakMode(false);
    navigateTo(Section.Study);
  }, [navigateTo]);

  const viewGames = useCallback(() => {
    setIsBreakMode(false);
    navigateTo(Section.GameMenu);
  }, [navigateTo]);
  
  const renderSection = () => {
    switch (currentSection) {
      case Section.VideoIntro:
        return <VideoIntro onComplete={handleIntroComplete} />;
      case Section.MainMenu:
        return <MainMenu navigateTo={navigateTo} onTestGames={viewGames} />;
      case Section.Breathe:
        return <BreatheSection onBack={() => navigateTo(Section.MainMenu)} />;
      case Section.StudyLevel:
        return <StudyLevelSection onLevelSelect={handleLevelSelect} onHistoryClick={() => navigateTo(Section.StudyHistory)} onBack={() => navigateTo(Section.MainMenu)} />;
      case Section.Study:
        if (!selectedStudyLevel) {
          // Fallback in case state is lost
          return <StudyLevelSection onLevelSelect={handleLevelSelect} onHistoryClick={() => navigateTo(Section.StudyHistory)} onBack={() => navigateTo(Section.MainMenu)} />;
        }
        return <StudySection level={selectedStudyLevel} onBack={() => navigateTo(Section.StudyLevel)} onBreakTime={startBreak} />;
      case Section.StudyHistory:
        return <StudyHistorySection onBack={() => navigateTo(Section.StudyLevel)} />;
       case Section.GameMenu:
        return <GameMenuSection navigateTo={navigateTo} onBreakEnd={endBreak} onBack={() => navigateTo(Section.MainMenu)} isBreakTime={isBreakMode} />;
      case Section.Basketball:
        return <BasketballGame onBack={() => navigateTo(Section.GameMenu)} onBreakEnd={endBreak} isBreakTime={isBreakMode} />;
      case Section.MultiBall:
        return <MultiBallGame onBack={() => navigateTo(Section.GameMenu)} onBreakEnd={endBreak} isBreakTime={isBreakMode} />;
      case Section.MemoryGame:
        return <MemoryGame onBack={() => navigateTo(Section.GameMenu)} onBreakEnd={endBreak} isBreakTime={isBreakMode} />;
      case Section.Customization:
        return <CustomizationSection onBack={() => navigateTo(Section.MainMenu)} />;
      case Section.Presentation:
        return <Presentation onBack={() => navigateTo(Section.MainMenu)} />;
      default:
        return <VideoIntro onComplete={handleIntroComplete} />;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-transparent font-sans">
       <div 
        className="w-full max-w-md mx-auto rounded-2xl shadow-2xl p-6 md:p-8 relative overflow-hidden transition-colors duration-500"
        style={{ 
          backgroundColor: `rgba(var(--color-card-bg), var(--card-bg-opacity))`,
          color: `rgb(var(--color-text-primary))` 
        }}
      >
        <div key={currentSection} className="animate-section-enter">
          {renderSection()}
        </div>
      </div>
    </div>
  );
}

export default App;