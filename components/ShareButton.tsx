import React, { useState } from 'react';
import AnimatedButton from './AnimatedButton';

const ShareButton: React.FC = () => {
  const [feedbackText, setFeedbackText] = useState('Compartilhar');

  const handleShare = async () => {
    const shareData = {
      title: 'Zenith: AI Study & Focus',
      text: 'Confira este app incrível para foco e estudos com IA!',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.error('Erro ao compartilhar:', error);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      try {
        await navigator.clipboard.writeText(shareData.url);
        setFeedbackText('Copiado!');
        setTimeout(() => setFeedbackText('Compartilhar'), 2000);
      } catch (error) {
        console.error('Erro ao copiar para a área de transferência:', error);
        alert('Para compartilhar, copie o link da barra de endereço do seu navegador.');
      }
    }
  };

  return (
    <AnimatedButton
      onClick={handleShare}
      className="w-full font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 active:brightness-90 flex items-center justify-center"
      style={{
        backgroundColor: `rgb(var(--color-primary))`,
        color: `rgb(var(--color-text-on-primary))`
      }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6.002l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.367a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
      </svg>
      {feedbackText}
    </AnimatedButton>
  );
};

export default ShareButton;