import React from 'react';

interface MicrophoneWaveformProps {
  isListening: boolean;
}

const MicrophoneWaveform: React.FC<MicrophoneWaveformProps> = ({ isListening }) => {
  return (
    <div
      className={`absolute inset-0 rounded-full overflow-hidden transition-opacity duration-500 ease-in-out ${
        isListening ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      <div className="waveform-bg" />
      <div className="waveform-wave waveform-wave1" />
      <div className="waveform-wave waveform-wave2" />
    </div>
  );
};

export default MicrophoneWaveform;
