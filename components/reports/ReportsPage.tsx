


import React, { useState, useMemo } from 'react';
import Sidebar from '../Sidebar';
import { AppView } from '../../App';
import DownloadIcon from './DownloadIcon';
import EditIcon from '../icons/EditIcon';
import EditReportModal from './EditReportModal';
import { Report } from '../../types';

interface ReportsPageProps {
  onLogout: () => void;
  userRole: 'user' | 'admin';
  onNavigate: (view: AppView) => void;
  activeView: AppView;
  reports: Report[];
  onUpdateReport: (updatedReport: Report) => void;
  onAddReport: (newReportData: Omit<Report, 'id' | 'date'>) => void;
}

type SortKey = 'name' | 'state' | 'date' | 'status';
type SortDirection = 'asc' | 'desc';

const SortIcon = ({ direction }: { direction: SortDirection }) => (
    <svg className="w-3 h-3 ml-1 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        {direction === 'asc' 
            ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />}
    </svg>
);


const ReportsPage: React.FC<ReportsPageProps> = ({ onLogout, userRole, onNavigate, activeView, reports, onUpdateReport, onAddReport }) => {
    const [filter, setFilter] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: SortDirection }>({ key: 'date', direction: 'desc' });
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingReport, setEditingReport] = useState<Report | null>(null);

    const handleEditClick = (report: Report) => {
        setEditingReport(report);
        setIsEditModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsEditModalOpen(false);
        setEditingReport(null);
    };

    const handleSaveReport = (updatedReport: Report) => {
        onUpdateReport(updatedReport);
        handleCloseModal();
    };

    const sortedAndFilteredReports = useMemo(() => {
        let sorted = [...reports];
        sorted.sort((a, b) => {
            if (sortConfig.key === 'date') {
                return sortConfig.direction === 'asc'
                    ? new Date(a.date).getTime() - new Date(b.date).getTime()
                    : new Date(b.date).getTime() - new Date(a.date).getTime();
            }
            if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
            if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });

        if (filter) {
            return sorted.filter(report =>
                report.name.toLowerCase().includes(filter.toLowerCase()) ||
                report.state.toLowerCase().includes(filter.toLowerCase())
            );
        }
        return sorted;
    }, [filter, sortConfig, reports]);

    const requestSort = (key: SortKey) => {
        let direction: SortDirection = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const getStatusClass = (status: Report['status']) => {
        switch (status) {
            case 'Completed': return 'bg-emerald-500/20 text-emerald-300';
            case 'Processing': return 'bg-amber-500/20 text-amber-300 animate-pulse';
            case 'Failed': return 'bg-red-500/20 text-red-300';
        }
    };

    return (
        <>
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
                                <h1 className="text-2xl font-bold">Generated Reports</h1>
                                <p className="text-sm text-[color:var(--color-text-secondary)]">Browse, sort, and download analytical reports.</p>
                            </div>
                            <input
                                type="text"
                                placeholder="Filter reports..."
                                value={filter}
                                onChange={e => setFilter(e.target.value)}
                                className="bg-[color:var(--color-bg-light-indigo)]/70 border border-[color:var(--color-accent-teal)]/20 rounded-md py-1.5 pl-4 pr-4 text-sm focus:ring-2 focus:ring-[color:var(--color-accent-teal)] focus:outline-none w-64"
                            />
                        </div>
                    </div>
                    <div className="p-4">
                        <div className="bg-[color:var(--color-bg-light-indigo)]/40 border border-[color:var(--color-accent-teal)]/20 rounded-lg shadow-lg overflow-hidden">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-[color:var(--color-bg-mid-indigo)]/50 text-xs text-[color:var(--color-text-secondary)] uppercase tracking-wider">
                                    <tr>
                                        {['name', 'state', 'date', 'status'].map(key => (
                                            <th key={key} scope="col" className="px-6 py-3">
                                                <button onClick={() => requestSort(key as SortKey)} className="flex items-center">
                                                    {key}
                                                    {sortConfig.key === key && <SortIcon direction={sortConfig.direction} />}
                                                </button>
                                            </th>
                                        ))}
                                        <th scope="col" className="px-6 py-3 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[color:var(--color-accent-teal)]/20">
                                    {sortedAndFilteredReports.map(report => (
                                        <tr key={report.id} className="hover:bg-[color:var(--color-bg-light-indigo)]/30 transition-colors">
                                            <td className="px-6 py-4 font-medium text-[color:var(--color-text-primary)]">{report.name}</td>
                                            <td className="px-6 py-4">{report.state}</td>
                                            <td className="px-6 py-4">{new Date(report.date).toLocaleDateString()}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusClass(report.status)}`}>
                                                    {report.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end space-x-2">
                                                    <button onClick={() => handleEditClick(report)} className="text-[color:var(--color-accent-light-teal)] hover:text-[color:var(--color-accent-teal)]">
                                                        <EditIcon />
                                                    </button>
                                                    <button className="text-[color:var(--color-accent-light-teal)] hover:text-[color:var(--color-accent-teal)] disabled:text-gray-500" disabled={report.status !== 'Completed'}>
                                                        <DownloadIcon />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
            <EditReportModal
                isOpen={isEditModalOpen}
                onClose={handleCloseModal}
                report={editingReport}
                onSave={handleSaveReport}
            />
        </>
    );
};

export default ReportsPage;