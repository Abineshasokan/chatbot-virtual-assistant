
import React, { useState } from 'react';
import ChatApp from './ChatApp';
import AuthPage from './components/auth/AuthPage';
import DashboardPage from './components/dashboard/DashboardPage';
import StatesPage from './components/states/StatesPage';
import ReportsPage from './components/reports/ReportsPage';
import PredictionsPage from './components/predictions/PredictionsPage';
import { Report } from './types';
import { mockReports } from './constants/reports';

export type AppView = 'chat' | 'dashboard' | 'states' | 'reports' | 'predictions';

const App: React.FC = () => {
    const [userRole, setUserRole] = useState<'user' | 'admin' | null>(null);
    const [view, setView] = useState<AppView>('dashboard');
    const [reports, setReports] = useState<Report[]>(mockReports);

    const handleLogin = (role: 'user' | 'admin') => {
        setUserRole(role);
        setView(role === 'admin' ? 'dashboard' : 'chat'); // Default to dashboard for admin, chat for user
    };

    const handleLogout = () => {
        setUserRole(null);
    };
    
    const handleNavigate = (targetView: AppView) => {
        // Prevent users from accessing admin-only pages
        if (userRole === 'user' && targetView === 'dashboard') {
            return;
        }
        setView(targetView);
    };

    const handleAddReport = (newReportData: Omit<Report, 'id' | 'date'>) => {
        const newReport: Report = {
            ...newReportData,
            id: crypto.randomUUID(),
            date: new Date().toISOString().split('T')[0],
        };
        setReports(prevReports => [newReport, ...prevReports]);
    };

    const handleUpdateReport = (updatedReport: Report) => {
        setReports(prevReports => 
            prevReports.map(report => report.id === updatedReport.id ? updatedReport : report)
        );
    };

    const LoggedInContent = () => {
        const renderView = () => {
            switch(view) {
                case 'chat':
                    return <ChatApp userRole={userRole!} onLogout={handleLogout} onNavigate={handleNavigate} activeView={view} onAddReport={handleAddReport} />;
                case 'dashboard':
                    return <DashboardPage userRole={userRole!} onLogout={handleLogout} onNavigate={handleNavigate} activeView={view} onAddReport={handleAddReport} />;
                case 'states':
                    return <StatesPage userRole={userRole!} onLogout={handleLogout} onNavigate={handleNavigate} activeView={view} onAddReport={handleAddReport} />;
                case 'reports':
                    return <ReportsPage userRole={userRole!} onLogout={handleLogout} onNavigate={handleNavigate} activeView={view} reports={reports} onUpdateReport={handleUpdateReport} onAddReport={handleAddReport} />;
                case 'predictions':
                    return <PredictionsPage userRole={userRole!} onLogout={handleLogout} onNavigate={handleNavigate} activeView={view} onAddReport={handleAddReport} />;
                default:
                    return <ChatApp userRole={userRole!} onLogout={handleLogout} onNavigate={handleNavigate} activeView={view} onAddReport={handleAddReport} />;
            }
        }
        
        return <>{renderView()}</>;
    };

    return (
        <>
            {userRole ? <LoggedInContent /> : <AuthPage onLogin={handleLogin} />}
        </>
    );
};

export default App;