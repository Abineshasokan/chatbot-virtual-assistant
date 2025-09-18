


import React from 'react';
import Sidebar from '../Sidebar';
import { AppView } from '../../App';
import GoogleGeoChart from '../GoogleGeoChart';
import { categoryColors, categoryDescriptions, GroundwaterData } from '../../constants/groundwaterData';
import { Report } from '../../types';

interface StatesPageProps {
  onLogout: () => void;
  userRole: 'user' | 'admin';
  onNavigate: (view: AppView) => void;
  activeView: AppView;
  onAddReport: (newReportData: Omit<Report, 'id' | 'date'>) => void;
}

const StatesPage: React.FC<StatesPageProps> = ({ onLogout, userRole, onNavigate, activeView, onAddReport }) => {
    
    const handleStateSelect = (stateName: string) => {
        // Future enhancement: could navigate to a detailed state view
        alert(`Selected ${stateName}. In a full app, this might navigate to a detailed page.`);
    };
    
    return (
        <div className="flex h-screen w-screen text-base">
            <Sidebar 
                selectedLanguage="English" // Placeholder, as language is chat-specific
                onLanguageChange={() => {}}
                onClearChat={() => onNavigate('chat')} // "New Chat" button can navigate to chat
                onLogout={onLogout}
                userRole={userRole}
                onSystemInstructionChange={async () => {}}
                onKnowledgeUpdate={() => {}}
                isUpdatingSystem={false}
                onNavigate={onNavigate}
                activeView={activeView}
                onAddReport={onAddReport}
            />
            <main className="flex-1 flex flex-col bg-transparent">
                <div className="p-4 border-b border-[color:var(--color-accent-teal)]/20">
                    <h1 className="text-2xl font-bold">States Overview</h1>
                    <p className="text-sm text-[color:var(--color-text-secondary)]">
                        Interactive map of groundwater extraction stages across India.
                    </p>
                </div>
                <div className="flex-grow p-4 flex flex-col md:flex-row gap-4 overflow-hidden">
                   <div className="w-full h-full md:w-3/4 bg-[color:var(--color-bg-light-indigo)]/40 rounded-lg p-2 flex items-center justify-center border border-[color:var(--color-accent-teal)]/20">
                         <GoogleGeoChart onStateSelect={handleStateSelect} />
                    </div>
                    <div className="w-full md:w-1/4 p-4 bg-[color:var(--color-bg-light-indigo)]/40 rounded-lg border border-[color:var(--color-accent-teal)]/20 overflow-y-auto">
                        <h3 className="font-semibold mb-3 text-[color:var(--color-text-primary)]">Legend</h3>
                        <div className="space-y-4 text-sm">
                            {Object.entries(categoryColors).map(([category, color]) => (
                                <div key={category} className="flex items-center">
                                    <span style={{ backgroundColor: color }} className="w-5 h-5 rounded-full mr-3 flex-shrink-0 border border-white/20"></span>
                                    <div>
                                        <p className="font-medium text-[color:var(--color-text-primary)]">{category}</p>
                                        <p className="text-xs text-[color:var(--color-text-secondary)]">{categoryDescriptions[category as GroundwaterData['category']]}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default StatesPage;