


import React, { useState, useMemo } from 'react';
import Sidebar from '../Sidebar';
import { AppView } from '../../App';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Area } from 'recharts';
import { wellPredictionData, wellIds } from '../../constants/predictionData';
import { Report } from '../../types';

interface PredictionsPageProps {
  onLogout: () => void;
  userRole: 'user' | 'admin';
  onNavigate: (view: AppView) => void;
  activeView: AppView;
  onAddReport: (newReportData: Omit<Report, 'id' | 'date'>) => void;
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 bg-[color:var(--color-bg-deep-indigo)]/80 backdrop-blur-sm shadow-lg rounded-md border border-[color:var(--color-accent-teal)]/30">
          <p className="label text-[color:var(--color-text-primary)] font-bold">{label}</p>
          {payload.map((pld: any) => (
            <div key={pld.dataKey} style={{ color: pld.color }}>
                {pld.dataKey === 'confidence' 
                    ? `Confidence Range: ${pld.value[0].toFixed(2)} to ${pld.value[1].toFixed(2)} mbgl`
                    : `${pld.name}: ${pld.value.toFixed(2)} mbgl`
                }
            </div>
          ))}
        </div>
      );
    }
    return null;
};


const PredictionsPage: React.FC<PredictionsPageProps> = ({ onLogout, userRole, onNavigate, activeView, onAddReport }) => {
    const [selectedWell, setSelectedWell] = useState<string>(wellIds[0]);

    const chartData = useMemo(() => {
        return wellPredictionData[selectedWell] || [];
    }, [selectedWell]);

    return (
        <div className="flex h-screen w-screen text-base">
            <Sidebar 
                selectedLanguage="English"
                onLanguageChange={() => {}}
                onClearChat={() => onNavigate('chat')}
                onLogout={onLogout}
                userRole={userRole}
                onSystemInstructionChange={async () => {}}
                onKnowledgeUpdate={() => {}}
                isUpdatingSystem={false}
                onNavigate={onNavigate}
                activeView={activeView}
                onAddReport={onAddReport}
            />
            <main className="flex-1 flex flex-col bg-transparent overflow-y-auto">
                <div className="p-4 border-b border-[color:var(--color-accent-teal)]/20 sticky top-0 bg-[color:var(--color-bg-deep-indigo)]/80 backdrop-blur-sm z-10">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold">Predictive Analysis</h1>
                            <p className="text-sm text-[color:var(--color-text-secondary)]">Forecast future groundwater levels based on historical trends.</p>
                        </div>
                        <div className="w-72">
                            <label htmlFor="well-select" className="sr-only">Select a Well</label>
                            <select
                                id="well-select"
                                value={selectedWell}
                                onChange={e => setSelectedWell(e.target.value)}
                                className="w-full text-sm font-medium bg-[color:var(--color-bg-light-indigo)] border-[color:var(--color-accent-teal)]/20 rounded-md p-2 focus:ring-2 focus:ring-[color:var(--color-accent-teal)] cursor-pointer text-[color:var(--color-text-primary)]"
                            >
                                {wellIds.map(id => <option key={id} value={id}>{id}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
                <div className="p-4 flex-grow">
                    <div className="bg-[color:var(--color-bg-light-indigo)]/40 border border-[color:var(--color-accent-teal)]/20 rounded-lg shadow-lg p-4 h-full flex flex-col">
                        <h3 className="text-lg font-semibold text-[color:var(--color-text-primary)] mb-4">
                            Forecast for: <span className="text-[color:var(--color-accent-light-teal)]">{selectedWell}</span>
                        </h3>
                        <div className="flex-grow">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart
                                    data={chartData}
                                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-accent-teal)" strokeOpacity={0.1} />
                                    <XAxis dataKey="date" stroke="currentColor" fontSize={12} />
                                    <YAxis stroke="currentColor" fontSize={12} label={{ value: 'mbgl', angle: -90, position: 'insideLeft' }} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend wrapperStyle={{fontSize: "14px"}}/>
                                    <Line type="monotone" dataKey="historical" stroke="#A9A4D4" strokeWidth={2} name="Historical Level" dot={false} />
                                    <Line type="monotone" dataKey="forecast" stroke="var(--color-accent-teal)" strokeWidth={2} strokeDasharray="5 5" name="Forecasted Level" dot={false} />
                                    {/* FIX: The `stroke` prop on the Area component expects a string, not a boolean. Changed `false` to `"none"` to disable the stroke. */}
                                    <Area type="monotone" dataKey="confidence" stroke="none" fill="var(--color-accent-teal)" fillOpacity={0.2} name="Confidence Interval" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PredictionsPage;