
import React from 'react';
import CloseIcon from './icons/CloseIcon';
import { categoryColors, categoryDescriptions, GroundwaterData } from '../constants/groundwaterData';
import GoogleGeoChart from './GoogleGeoChart';

interface MapBrowserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStateSelect: (stateName: string) => void;
}

const MapBrowserModal: React.FC<MapBrowserModalProps> = ({ isOpen, onClose, onStateSelect }) => {
    if (!isOpen) return null;

    return (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="map-modal-title"
        >
            <div
                className="bg-[color:var(--color-bg-mid-indigo)]/80 border border-[color:var(--color-accent-teal)]/20 rounded-2xl shadow-2xl p-6 w-full max-w-5xl text-white relative flex flex-col max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-4 flex-shrink-0">
                    <h2 id="map-modal-title" className="text-xl font-bold text-[color:var(--color-text-primary)]">Groundwater Extraction Map</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-[color:var(--color-bg-light-indigo)]" aria-label="Close map view">
                        <CloseIcon />
                    </button>
                </div>

                <div className="flex-grow overflow-hidden rounded-lg relative bg-transparent flex flex-col md:flex-row gap-4 min-h-0">
                    <div className="w-full md:w-3/4 h-full bg-[color:var(--color-bg-deep-indigo)]/50 rounded-lg p-2 flex items-center justify-center">
                         <GoogleGeoChart onStateSelect={onStateSelect} />
                    </div>
                    <div className="w-full md:w-1/4 p-2 flex-shrink-0">
                        <h3 className="font-semibold mb-3 text-[color:var(--color-text-secondary)]">Legend</h3>
                        <div className="space-y-3 text-sm">
                            {Object.entries(categoryColors).map(([category, color]) => (
                                <div key={category} className="flex items-center">
                                    <span style={{ backgroundColor: color }} className="w-4 h-4 rounded-full mr-3 flex-shrink-0 border border-white/20"></span>
                                    <div>
                                        <p className="font-medium text-[color:var(--color-text-primary)]">{category}</p>
                                        <p className="text-xs text-[color:var(--color-text-secondary)]">{categoryDescriptions[category as GroundwaterData['category']]}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                 <div className="mt-4 pt-4 border-t border-[color:var(--color-accent-teal)]/20 flex-shrink-0">
                    <p className="text-xs text-center text-[color:var(--color-text-secondary)]">Click on a state to get detailed groundwater information. Data based on CGWB report.</p>
                </div>
            </div>
        </div>
    );
};

export default MapBrowserModal;