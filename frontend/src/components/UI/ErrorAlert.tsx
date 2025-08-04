import React, { useEffect, useState } from 'react';

interface ErrorAlertProps {
  message: string;
  duration?: number; // duração em segundos
  onClose?: () => void;
}

const ErrorAlert: React.FC<ErrorAlertProps> = ({ message, duration = 5, onClose }) => {
  const [progress, setProgress] = useState(100);
  const [isVisible, setIsVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    // Reset quando recebe nova mensagem
    setProgress(100);
    setIsVisible(true);
    setIsPaused(false);
  }, [message]);

  useEffect(() => {
    if (isPaused) return;

    let interval: NodeJS.Timeout;
    
    // Delay inicial de 2 segundos antes de começar a contar
    const startDelay = setTimeout(() => {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev <= 0) {
            clearInterval(interval);
            setIsVisible(false);
            if (onClose) {
              setTimeout(onClose, 300); // Aguarda animação de saída
            }
            return 0;
          }
          return prev - (100 / (duration * 10)); // Atualiza a cada 100ms
        });
      }, 100);
    }, 2000); // 2 segundos de delay antes de começar

    return () => {
      clearTimeout(startDelay);
      if (interval) clearInterval(interval);
    };
  }, [duration, onClose, isPaused]);

  if (!isVisible) return null;

  return (
    <div 
      className={`
        relative overflow-hidden bg-red-50 border-2 border-red-300 rounded-lg shadow-lg
        transform transition-all duration-500 ease-in-out
        ${isVisible ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-2 opacity-0 scale-95'}
      `}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-6 w-6 text-red-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3 flex-1">
            <h3 className="text-sm font-bold text-red-800 uppercase tracking-wide">
              NÃO AUTORIZADO
            </h3>
            <p className="mt-1 text-sm text-red-700">
              {message}
            </p>
            <p className="mt-2 text-xs text-red-600">
              Esta mensagem desaparecerá em {Math.ceil(progress * duration / 100)} segundos
            </p>
          </div>
          <div className="ml-3 flex-shrink-0">
            <button
              onClick={() => {
                setIsVisible(false);
                if (onClose) setTimeout(onClose, 300);
              }}
              className="inline-flex text-red-400 hover:text-red-600 transition-colors"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Barra de progresso */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-red-200">
        <div 
          className={`h-full transition-all duration-100 ease-linear ${
            isPaused ? 'bg-red-600' : 'bg-red-500'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {/* Indicador de pausa */}
      {isPaused && (
        <div className="absolute top-2 right-2 text-xs text-red-600 font-medium">
          PAUSADO
        </div>
      )}
    </div>
  );
};

export default ErrorAlert;