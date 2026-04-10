import React, { useState, useCallback, useEffect, useContext } from 'react';
import { StudyLevel, GeneratedStudyData, QuizQuestion, HistoryEntry } from '../types';
import { generateStudyMaterial } from '../services/geminiService';
import { useTimer } from '../hooks/useTimer';
import { STUDY_DURATION_SECONDS } from '../constants';
import { ThemeContext } from '../contexts/ThemeContext';
import AnimatedButton from './AnimatedButton';

interface StudySectionProps {
  level: StudyLevel;
  onBack: () => void;
  onBreakTime: () => void;
}

const Quiz: React.FC<{ questions: QuizQuestion[] }> = ({ questions }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ correct: boolean; explanation: string } | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const { theme } = useContext(ThemeContext);

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswer = (option: string) => {
    if (feedback) return; // Prevent answering again

    const correct = option === currentQuestion.answer;
    if (correct) {
      setScore(s => s + 1);
    }
    setSelectedOption(option);
    setFeedback({ correct, explanation: currentQuestion.explanation });
  };

  const handleNextQuestion = () => {
    setFeedback(null);
    setSelectedOption(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
    } else {
      setQuizFinished(true);
    }
  };
  
  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setFeedback(null);
    setSelectedOption(null);
    setQuizFinished(false);
  }

  if (quizFinished) {
    return (
      <div className="mt-4 p-4 border rounded-lg text-center" style={{ backgroundColor: `rgba(var(--color-secondary), 0.1)`}}>
        <p className="font-bold text-lg mb-2" style={{ color: `rgb(var(--color-text-primary))` }}>Quiz Concluído!</p>
        <p className="text-md" style={{ color: `rgb(var(--color-text-secondary))` }}>Você acertou {score} de {questions.length} questões.</p>
        <AnimatedButton onClick={restartQuiz} className="mt-4 w-full text-white font-semibold py-2 px-4 rounded-full transition-all duration-150 ease-in-out active:scale-95 active:brightness-90" style={{backgroundColor: `rgb(var(--color-secondary))`}}>Refazer Quiz</AnimatedButton>
      </div>
    );
  }
  
  return (
    <div className="mt-6">
       <h3 className="text-xl font-bold mb-3" style={{ color: `rgb(var(--color-secondary))` }}>Quiz Rápido</h3>
        <div className="space-y-3 p-4 rounded-lg" style={{ backgroundColor: `rgba(var(--color-text-primary), 0.04)` }}>
            <p className="text-lg font-medium">{currentQuestion.question}</p>
            <div className="flex flex-col space-y-3 mt-4">
                {currentQuestion.options.map((option) => {
                    const isCorrectAnswer = option === currentQuestion.answer;
                    const isSelectedAnswer = option === selectedOption;
                    let buttonClasses = 'p-3 rounded-lg text-left transition-all duration-150 ease-in-out w-full flex items-center';
                    let icon = null;

                    if (feedback) {
                        buttonClasses += ' cursor-not-allowed';
                        if (isCorrectAnswer) {
                            buttonClasses += ' bg-emerald-200 text-emerald-800 font-bold';
                            icon = (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            );
                        } else if (isSelectedAnswer) { // Incorrect and selected
                            buttonClasses += ' bg-rose-200 text-rose-800';
                             icon = (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.697a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            );
                        } else { // Incorrect and not selected
                            buttonClasses += ' bg-slate-100 text-slate-500 opacity-60';
                        }
                    } else {
                        buttonClasses += ' bg-gray-500 bg-opacity-10 hover:bg-opacity-20 shadow-sm active:scale-95 active:brightness-95';
                    }

                    return (
                        <AnimatedButton 
                            key={option} 
                            onClick={() => handleAnswer(option)}
                            disabled={!!feedback}
                            className={buttonClasses}
                        >
                            {icon}
                            <span>{option}</span>
                        </AnimatedButton>
                    );
                })}
            </div>
        </div>
        {feedback && (
            <div className="mt-4 p-4 border rounded-lg" style={{ backgroundColor: `rgba(var(--color-text-primary), 0.04)`, borderColor: 'rgba(var(--color-neutral), 0.3)' }}>
                <p className={`font-bold text-lg mb-2 ${feedback.correct ? 'text-emerald-600' : 'text-rose-600'}`}>{feedback.correct ? "Parabéns, você acertou!" : "Ops, você errou."}</p>
                <p className="text-sm" style={{ color: `rgb(var(--color-text-secondary))` }}>{feedback.explanation}</p>
                <AnimatedButton onClick={handleNextQuestion} className="mt-4 w-full text-white font-semibold py-2 px-4 rounded-full transition-all duration-150 ease-in-out active:scale-95 active:brightness-90" style={{backgroundColor: `rgb(var(--color-secondary))`}}>Próxima Questão</AnimatedButton>
            </div>
        )}
    </div>
  )
}


const StudySection: React.FC<StudySectionProps> = ({ level, onBack, onBreakTime }) => {
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [studyData, setStudyData] = useState<GeneratedStudyData | null>(null);
  const [expandedSections, setExpandedSections] = useState<boolean[]>([]);
  const { theme } = useContext(ThemeContext);

  const pomodoroTimer = useTimer(STUDY_DURATION_SECONDS, onBreakTime);

  useEffect(() => {
    return () => pomodoroTimer.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  const toggleSection = (index: number) => {
    setExpandedSections(prev => {
      const newExpanded = [...prev];
      newExpanded[index] = !newExpanded[index];
      return newExpanded;
    });
  };

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Por favor, digite um tema para estudar.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setStudyData(null);
    pomodoroTimer.stop();

    try {
      const data = await generateStudyMaterial(topic, level);
      setStudyData(data);
      saveToHistory({ topic, level, date: new Date().toISOString() });
      setExpandedSections(data.studyMaterial.sections.map((_, index) => index === 0));
      pomodoroTimer.start();
    } catch (e: any) {
      setError(e.message || "Ocorreu um erro desconhecido.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const saveToHistory = (entry: HistoryEntry) => {
    const history: HistoryEntry[] = JSON.parse(localStorage.getItem('studyHistory') || '[]');
    const newHistory = [entry, ...history.filter(item => item.topic !== entry.topic || item.level !== entry.level)];
    localStorage.setItem('studyHistory', JSON.stringify(newHistory.slice(0, 10)));
  };

  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold" style={{ color: `rgb(var(--color-text-primary))` }}>Estudos com IA</h2>
      <p className="text-5xl font-mono my-4" style={{ color: `rgb(var(--color-text-secondary))` }}>{pomodoroTimer.formattedTime}</p>
      <p className="mb-4" style={{ color: `rgb(var(--color-text-secondary))` }}>Nível: <span className="font-bold" style={{ color: `rgb(var(--color-secondary))` }}>{level}</span></p>

      <div className="space-y-4">
        <input 
          type="text" 
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Digite o tema (ex: Física Quântica)"
          className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2"
          style={{borderColor: `rgba(var(--color-primary), 0.5)`}}
          disabled={isLoading}
        />
        <AnimatedButton 
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center active:scale-95 active:brightness-90"
          style={{ backgroundColor: `rgb(var(--color-secondary))` }}
        >
          {isLoading ? (
             <div className="w-6 h-6 border-4 border-t-transparent border-white rounded-full animate-spin"></div>
          ) : (
            'Gerar Material e Iniciar Pomodoro'
          )}
        </AnimatedButton>
      </div>
      
      {error && <p className="mt-4" style={{ color: `rgb(var(--color-danger))` }}>{error}</p>}
      
      {studyData && (
        <div 
            className="text-left mt-6 p-4 border rounded-lg max-h-[50vh] overflow-y-auto"
            style={{ backgroundColor: `rgba(var(--color-card-bg), 0.97)`, borderColor: `rgba(var(--color-neutral), 0.3)` }}
        >
          <h3 className="text-2xl font-bold mb-4" style={{ color: `rgb(var(--color-secondary))` }}>{studyData.studyMaterial.title}</h3>
           <div className="space-y-1">
            {studyData.studyMaterial.sections.map((section, i) => (
              <div key={i} className="border-b" style={{ borderColor: 'rgba(var(--color-neutral), 0.2)' }}>
                <button
                    onClick={() => toggleSection(i)}
                    className="w-full flex justify-between items-center text-left py-3 transition-colors hover:bg-slate-500/10 rounded-md px-2"
                    aria-expanded={expandedSections[i]}
                    aria-controls={`section-content-${i}`}
                >
                    <h4 className="font-bold text-lg" style={{ color: `rgb(var(--color-text-primary))` }}>{section.heading}</h4>
                    <span className="transform transition-transform duration-300" style={{ transform: expandedSections[i] ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: `rgb(var(--color-text-secondary))` }}>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </span>
                </button>
                <div
                    id={`section-content-${i}`}
                    className="overflow-hidden transition-all duration-500 ease-in-out"
                    style={{ maxHeight: expandedSections[i] ? '1000px' : '0px' }}
                >
                    <div className="pt-1 pb-4 px-2">
                        <p className="leading-relaxed" style={{ color: `rgb(var(--color-text-secondary))` }}>{section.content}</p>
                    </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t pt-4" style={{ borderColor: 'rgba(var(--color-neutral), 0.3)' }}>
            <h4 className="font-bold mb-2" style={{ color: `rgb(var(--color-text-primary))` }}>Links para Aprofundar:</h4>
            {studyData.studyMaterial.links.map((link, i) => (
                <a href={link.url} target="_blank" rel="noopener noreferrer" key={i} className="hover:underline block text-sm" style={{ color: `rgb(var(--color-primary))` }}>{link.text}</a>
            ))}
          </div>
          <Quiz questions={studyData.quizQuestions} />
        </div>
      )}

      <AnimatedButton onClick={onBack} className="w-full text-white font-bold py-2 px-4 rounded-full transition-all duration-150 ease-in-out mt-6 active:scale-95 active:brightness-90" style={{backgroundColor: `rgb(var(--color-neutral))`}}>Voltar para Seleção de Nível</AnimatedButton>
    </section>
  );
};

export default StudySection;