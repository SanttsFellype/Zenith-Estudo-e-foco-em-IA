import React, { useState, useCallback, useEffect } from 'react';
import AnimatedButton from './AnimatedButton';

interface PresentationProps {
  onBack: () => void;
}

const slides = [
  // Slide 1: Title
  {
    title: "Zenith: AI Study & Focus",
    imageUrl: null,
    content: (
      <div className="text-center">
        <div className="flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mr-4" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="12" style={{ fill: `rgb(var(--color-primary))` }} />
            <path d="M21 4H8.25l7.5 8.25L3.75 20h12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: `rgb(var(--color-text-on-primary))` }} fill="none" />
          </svg>
          <h1 className="text-6xl font-bold" style={{ color: `rgb(var(--color-text-primary))` }}>Zenith</h1>
        </div>
        <p className="text-xl" style={{ color: `rgb(var(--color-text-secondary))` }}>Potencialize seus estudos, encontre seu foco.</p>
      </div>
    ),
    textContent: "Potencialize seus estudos, encontre seu foco.",
  },
  // Slide 2: The Problem
  {
    title: "O Desafio do Estudante Moderno",
    imageUrl: 'https://images.pexels.com/photos/3768894/pexels-photo-3768894.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    content: (
      <ul className="space-y-3 text-left text-lg list-disc pl-5" style={{ color: `rgb(var(--color-text-secondary))` }}>
        <li>Dificuldade de concentração e procrastinação.</li>
        <li>Fadiga mental e esgotamento (burnout).</li>
        <li>Falta de materiais de estudo personalizados.</li>
        <li>Pausas que não recarregam as energias.</li>
      </ul>
    ),
    textContent: [
      "• Dificuldade de concentração e procrastinação.",
      "• Fadiga mental e esgotamento (burnout).",
      "• Falta de materiais de estudo personalizados.",
      "• Pausas que não recarregam as energias."
    ].join("\n"),
  },
  // Slide 3: Our Solution
  {
    title: "Nossa Solução: Zenith",
    imageUrl: 'https://storage.googleapis.com/aistudio-hosting/zenith/solution-ui.png',
    content: (
      <p className="text-lg text-left" style={{ color: `rgb(var(--color-text-secondary))` }}>
        Uma solução completa que integra a <strong>Técnica Pomodoro</strong> com o poder da <strong>Inteligência Artificial</strong> para criar uma experiência de aprendizado imersiva, personalizada e eficaz.
      </p>
    ),
    textContent: "Uma solução completa que integra a Técnica Pomodoro com o poder da Inteligência Artificial para criar uma experiência de aprendizado imersiva, personalizada e eficaz.",
  },
  // Slide 4: Feature 1 - AI Studies
  {
    title: "Aprendizado Inteligente",
    imageUrl: 'https://storage.googleapis.com/aistudio-hosting/zenith/study-ui.png',
    content: (
      <ul className="space-y-3 text-left text-lg list-disc pl-5" style={{ color: `rgb(var(--color-text-secondary))` }}>
        <li><strong>Sessões Focadas:</strong> Ciclos de estudo de 20 minutos.</li>
        <li><strong>Material Personalizado:</strong> A IA gera material completo sobre qualquer tema, adaptado ao seu nível.</li>
        <li><strong>Conteúdo Rico:</strong> Inclui seções detalhadas, links para aprofundamento e um quiz interativo.</li>
      </ul>
    ),
    textContent: [
      "• Sessões Focadas: Ciclos de estudo de 20 minutos.",
      "• Material Personalizado: A IA gera material completo sobre qualquer tema, adaptado ao seu nível.",
      "• Conteúdo Rico: Inclui seções detalhadas, links para aprofundamento e um quiz interativo."
    ].join("\n"),
  },
   // Slide 5: Feature 2 - Breaks
  {
    title: "Pausas Reenergizantes",
    imageUrl: 'https://storage.googleapis.com/aistudio-hosting/zenith/games-ui.png',
    content: (
      <ul className="space-y-3 text-left text-lg list-disc pl-5" style={{ color: `rgb(var(--color-text-secondary))` }}>
        <li><strong>Atividade de Respiração:</strong> Exercício guiado para acalmar a mente e reduzir a ansiedade.</li>
        <li><strong>Minigames Divertidos:</strong> Jogos casuais (Basquete, Multi-Bolas, Jogo da Memória) para relaxar.</li>
        <li><strong>Tempo Controlado:</strong> Pausas de 7 minutos para garantir um descanso eficaz.</li>
      </ul>
    ),
    textContent: [
      "• Atividade de Respiração: Exercício guiado para acalmar a mente e reduzir a ansiedade.",
      "• Minigames Divertidos: Jogos casuais (Basquete, Multi-Bolas, Jogo da Memória) para relaxar.",
      "• Tempo Controlado: Pausas de 7 minutos para garantir um descanso eficaz."
    ].join("\n"),
  },
  // Slide 6: Feature 3 - Customization
  {
    title: "Crie seu Ambiente Perfeito",
    imageUrl: 'https://storage.googleapis.com/aistudio-hosting/zenith/customization-ui.png',
    content: (
      <ul className="space-y-3 text-left text-lg list-disc pl-5" style={{ color: `rgb(var(--color-text-secondary))` }}>
        <li><strong>Temas Imersivos:</strong> Belas imagens de fundo e paletas de cores harmoniosas.</li>
        <li><strong>Modo Claro & Escuro:</strong> Adapte a aparência para o seu conforto visual.</li>
        <li><strong>Música Ambiente:</strong> Trilha sonora relaxante para ajudar na concentração.</li>
      </ul>
    ),
    textContent: [
      "• Temas Imersivos: Belas imagens de fundo e paletas de cores harmoniosas.",
      "• Modo Claro & Escuro: Adapte a aparência para o seu conforto visual.",
      "• Música Ambiente: Trilha sonora relaxante para ajudar na concentração."
    ].join("\n"),
  },
  // Slide 7: Technology
  {
    title: "Tecnologia de Ponta",
    imageUrl: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    content: (
      <ul className="space-y-3 text-left text-lg list-disc pl-5" style={{ color: `rgb(var(--color-text-secondary))` }}>
        <li><strong>Powered by Gemini API:</strong> Geração de conteúdo de alta qualidade instantaneamente.</li>
        <li><strong>Progressive Web App (PWA):</strong> Instale no seu dispositivo para acesso offline e experiência nativa.</li>
        <li><strong>Design Responsivo:</strong> Funciona perfeitamente em qualquer tela.</li>
      </ul>
    ),
    textContent: [
      "• Powered by Gemini API: Geração de conteúdo de alta qualidade instantaneamente.",
      "• Progressive Web App (PWA): Instale no seu dispositivo para acesso offline e experiência nativa.",
      "• Design Responsivo: Funciona perfeitamente em qualquer tela."
    ].join("\n"),
  },
  // Slide 8: Target Audience
  {
    title: "Para Quem é o Zenith?",
    imageUrl: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    content: (
      <ul className="space-y-3 text-left text-lg list-disc pl-5" style={{ color: `rgb(var(--color-text-secondary))` }}>
        <li><strong>Estudantes</strong> de todos os níveis.</li>
        <li><strong>Concurseiros</strong> que buscam disciplina.</li>
        <li><strong>Profissionais</strong> em aprendizado contínuo.</li>
        <li>Qualquer pessoa que queira melhorar seu <strong>foco e produtividade</strong>.</li>
      </ul>
    ),
    textContent: [
      "• Estudantes de todos os níveis.",
      "• Concurseiros que buscam disciplina.",
      "• Profissionais em aprendizado contínuo.",
      "• Qualquer pessoa que queira melhorar seu foco e produtividade."
    ].join("\n"),
  },
  // Slide 9: Call to Action
  {
    title: "Comece sua Jornada de Foco",
    imageUrl: 'https://images.pexels.com/photos/691668/pexels-photo-691668.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    content: (
      <div className="text-center">
        <p className="text-2xl font-bold mt-4" style={{ color: `rgb(var(--color-text-primary))` }}>
            Zenith - O auge da sua concentração.
        </p>
      </div>
    ),
    textContent: "Zenith - O auge da sua concentração.",
  },
];

const Presentation: React.FC<PresentationProps> = ({ onBack }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [exportButtonText, setExportButtonText] = useState("Exportar Texto");

  const goToNext = useCallback(() => {
    setCurrentSlide(prev => Math.min(prev + 1, slides.length - 1));
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentSlide(prev => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        goToNext();
      } else if (event.key === 'ArrowLeft') {
        goToPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToNext, goToPrev]);
  
  const handleExportText = async () => {
    const fullText = slides.map(slide => {
        const title = slide.title === "Zenith: AI Study & Focus" ? slide.title : `## ${slide.title}`;
        return `${title}\n\n${slide.textContent}`;
    }).join('\n\n---\n\n');

    try {
        await navigator.clipboard.writeText(fullText);
        setExportButtonText("Texto Copiado!");
        setTimeout(() => setExportButtonText("Exportar Texto"), 2000);
    } catch (err) {
        console.error("Failed to copy text: ", err);
        setExportButtonText("Falha ao copiar");
        setTimeout(() => setExportButtonText("Exportar Texto"), 2000);
    }
  };
  
  const slide = slides[currentSlide];

  return (
    <section className="flex flex-col h-[75vh] md:h-[70vh]">
      <div className="flex-grow flex flex-col p-4 border-b-2 overflow-hidden" style={{ borderColor: `rgba(var(--color-neutral), 0.2)` }}>
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center flex-shrink-0" style={{ color: `rgb(var(--color-text-primary))` }}>
            {slide.title}
        </h2>
        <div key={currentSlide} className="animate-fadeIn flex-grow overflow-y-auto pr-2">
            {slide.imageUrl && (
                <img src={slide.imageUrl} alt={slide.title} className="w-full h-40 object-cover rounded-lg mb-4 shadow-md" />
            )}
            {slide.content}
        </div>
      </div>

      <div className="flex-shrink-0 p-4 space-y-3">
        <div className="flex justify-between items-center">
          <AnimatedButton onClick={goToPrev} disabled={currentSlide === 0} className="px-5 py-2 rounded-full font-semibold disabled:opacity-40 disabled:cursor-not-allowed" style={{ backgroundColor: `rgba(var(--color-neutral), 0.2)` }}>
            Anterior
          </AnimatedButton>
          <span className="text-sm font-mono" style={{ color: `rgb(var(--color-text-secondary))` }}>
            {currentSlide + 1} / {slides.length}
          </span>
          <AnimatedButton onClick={goToNext} disabled={currentSlide === slides.length - 1} className="px-5 py-2 rounded-full font-semibold disabled:opacity-40 disabled:cursor-not-allowed" style={{ backgroundColor: `rgba(var(--color-neutral), 0.2)` }}>
            Próximo
          </AnimatedButton>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <AnimatedButton 
            onClick={handleExportText} 
            className="w-full text-white font-bold py-2 px-4 rounded-full transition-colors duration-200" 
            style={{ backgroundColor: `rgb(var(--color-primary))` }}
          >
              {exportButtonText}
          </AnimatedButton>
          <AnimatedButton 
            onClick={onBack} 
            className="w-full text-white font-bold py-2 px-4 rounded-full" 
            style={{ backgroundColor: `rgb(var(--color-neutral))` }}
          >
            Sair
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
};

export default Presentation;