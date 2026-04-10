import React, { useState, useEffect } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import AnimatedButton from './AnimatedButton';

const isSafariOnIOS = () => {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  const iOS = !!ua.match(/iPad/i) || !!ua.match(/iPhone/i);
  const webkit = !!ua.match(/WebKit/i);
  return iOS && webkit && !ua.match(/CriOS/i);
};

const IOSInstallModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50" onClick={onClose}>
    <div className="p-6 rounded-2xl shadow-xl max-w-sm text-center" 
         style={{ backgroundColor: `rgb(var(--color-card-bg))`, color: `rgb(var(--color-text-primary))`}}
         onClick={(e) => e.stopPropagation()}>
      <h3 className="text-xl font-bold mb-3">Instalar App no iOS</h3>
      <p className="mb-4 text-sm" style={{ color: `rgb(var(--color-text-secondary))` }}>
        Para adicionar este aplicativo à sua tela inicial, siga estes passos:
      </p>
      <ol className="text-left text-sm space-y-3 mb-5 p-3 rounded-lg" style={{ backgroundColor: `rgba(var(--color-neutral), 0.1)`, color: `rgb(var(--color-text-secondary))` }}>
        <li>1. Toque no botão <strong>Compartilhar</strong> na barra de menu do Safari.</li>
        <li>2. Role para baixo e selecione <strong>"Adicionar à Tela de Início"</strong>.</li>
        <li>3. Toque em <strong>"Adicionar"</strong> no canto superior direito.</li>
      </ol>
      <AnimatedButton 
        onClick={onClose}
        className="w-full font-bold py-2 px-4 rounded-full transition-all duration-150 ease-in-out active:scale-95 active:brightness-90"
        style={{ backgroundColor: `rgb(var(--color-primary))`, color: `rgb(var(--color-text-on-primary))` }}
      >
        Entendi
      </AnimatedButton>
    </div>
  </div>
);


const InstallButton: React.FC = () => {
  const [installPrompt, handleInstall] = usePWAInstall();
  const [isStandalone, setIsStandalone] = useState(false);
  const [showIOSModal, setShowIOSModal] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(display-mode: standalone)').matches) {
      setIsStandalone(true);
    }
  }, []);

  if (isStandalone) {
    return (
      <button
        disabled
        className="w-full font-bold py-3 px-6 rounded-full shadow-lg flex items-center justify-center opacity-70 cursor-not-allowed"
        style={{
          backgroundColor: `rgb(var(--color-neutral))`,
          color: `rgb(var(--color-text-on-primary))`
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        Instalado
      </button>
    );
  }

  if (isSafariOnIOS()) {
    return (
      <>
        {showIOSModal && <IOSInstallModal onClose={() => setShowIOSModal(false)} />}
        <AnimatedButton
          onClick={() => setShowIOSModal(true)}
          className="w-full font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90 flex items-center justify-center"
          style={{
            backgroundColor: `rgb(var(--color-success))`,
            color: `rgb(var(--color-text-on-primary))`
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Instalar iOS
        </AnimatedButton>
      </>
    );
  }


  if (installPrompt) {
    return (
      <AnimatedButton
        onClick={handleInstall}
        className="w-full font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90 flex items-center justify-center"
        style={{
          backgroundColor: `rgb(var(--color-success))`,
          color: `rgb(var(--color-text-on-primary))`
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Instalar
      </AnimatedButton>
    );
  }

  return (
    <button
      disabled
      title="A instalação não está disponível neste navegador ou o app não atende aos critérios de PWA."
      className="w-full font-bold py-3 px-6 rounded-full shadow-lg flex items-center justify-center opacity-50 cursor-not-allowed"
      style={{
        backgroundColor: `rgb(var(--color-neutral))`,
        color: `rgb(var(--color-text-on-primary))`
      }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
      Web
    </button>
  );
};

export default InstallButton;