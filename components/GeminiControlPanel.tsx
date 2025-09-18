
import React, { useState } from 'react';
import SparklesIcon from './icons/SparklesIcon';
import ButtonSpinner from './icons/ButtonSpinner';

interface GeminiControlPanelProps {
  onSystemInstructionChange: (command: string) => Promise<void>;
  isUpdating: boolean;
}

const GeminiControlPanel: React.FC<GeminiControlPanelProps> = ({ onSystemInstructionChange, isUpdating }) => {
  const [prompt, setPrompt] = useState('');
  const [status, setStatus] = useState('');

  const handleCommand = async () => {
    if (!prompt.trim() || isUpdating) {
      if (!prompt.trim()) setStatus('Please enter a command.');
      return;
    }
    
    setStatus(''); // Clear local status
    await onSystemInstructionChange(prompt);
    setPrompt(''); // Clear input after command is sent
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.isDefaultPrevented()) {
      e.preventDefault();
      handleCommand();
    }
  };

  return (
    <div className="pt-4 border-t border-[color:var(--color-accent-teal)]/20">
      <h3 className="flex items-center text-sm font-bold text-[color:var(--color-text-secondary)] mb-2">
        <SparklesIcon />
        <span>Gemini AI Control</span>
      </h3>
      <div className="space-y-3 p-2 bg-[color:var(--color-bg-light-indigo)]/40 rounded-md">
        <label htmlFor="gemini-control-input" className="text-xs text-[color:var(--color-text-secondary)]">
          Describe a change to the bot's behavior (e.g., "Be more formal").
        </label>
        <div className="flex items-center space-x-2">
          <input
            id="gemini-control-input"
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Change behavior..."
            className="w-full text-sm bg-[color:var(--color-bg-light-indigo)] border-[color:var(--color-accent-teal)]/20 rounded-md p-2 focus:ring-2 focus:ring-[color:var(--color-accent-teal)] focus:outline-none disabled:opacity-50"
            disabled={isUpdating}
          />
          <button
            onClick={handleCommand}
            disabled={!prompt || isUpdating}
            className="p-2 text-sm font-medium text-[color:var(--color-bg-deep-indigo)] bg-[color:var(--color-accent-teal)] rounded-md hover:bg-[color:var(--color-accent-light-teal)] transition-colors disabled:bg-gray-600/50 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center justify-center w-20"
            aria-label="Apply AI change"
          >
            {isUpdating ? <ButtonSpinner /> : 'Apply'}
          </button>
        </div>
        {status && (
          <p className="text-xs text-center px-2 py-1 rounded-md text-yellow-300 bg-yellow-900/50">
            {status}
          </p>
        )}
      </div>
    </div>
  );
};

export default GeminiControlPanel;