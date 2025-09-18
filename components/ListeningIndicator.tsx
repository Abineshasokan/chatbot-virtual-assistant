
import React from 'react';
import MicrophoneWaveform from './icons/MicrophoneWaveform';

const ListeningIndicator: React.FC = () => {
  return (
    <div 
      className="absolute inset-0 bg-[color:var(--color-bg-deep-indigo)]/80 backdrop-blur-sm flex flex-col items-center justify-center z-20"
      aria-live="assertive"
      role="alert"
    >
      <div className="relative w-40 h-40 flex items-center justify-center">
        <MicrophoneWaveform isListening={true} />
        <div className="relative z-10">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-16 w-16 text-white"
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor" 
            strokeWidth={1.5}
            aria-hidden="true"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" 
            />
          </svg>
        </div>
      </div>
      <p className="mt-4 text-lg text-[color:var(--color-text-secondary)] animate-pulse">
        Listening...
      </p>
    </div>
  );
};

export default ListeningIndicator;