
import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Brush,
} from 'recharts';
import { indianDistricts } from '../../constants/districts';
import {
    kpiDataByState,
    categoryDataByState,
    districtSamplingDataByState,
    stateContributionDataByState,
    districtRankingDataByState,
    availableStates
} from '../../constants/dashboardData';
import { mockNotifications, Notification } from '../../constants/notifications';
import { exportDashboardToPDF } from '../../services/exportService';
import { AppView } from '../../App';
import { Report } from '../../types';


interface DashboardPageProps {
    onLogout: () => void;
    userRole: 'user' | 'admin';
    onNavigate: (view: AppView) => void;
    activeView: AppView;
    onAddReport: (newReportData: Omit<Report, 'id' | 'date'>) => void;
}

// Data for the static long-term well trend chart
const longTermWellData = [
  { year: '2003', level: -18.0 },
  { year: '2006', level: -17.0 },
  { year: '2009', level: -16.0 },
  { year: '2012', level: -15.5 },
  { year: '2015', level: -15.0 },
  { year: '2018', level: -14.8 },
  { year: '2021', level: -14.5 },
  { year: '2024', level: -14.2 },
];


const stateColors: { [key: string]: string } = {
    'Andhra Pradesh': '#34d399', 'Arunachal Pradesh': '#f97316', 'Assam': '#ef4444', 
    'Bihar': '#facc15', 'Chhattisgarh': '#3b82f6', 'Goa': '#8b5cf6', 'Gujarat': '#ec4899',
    'Haryana': '#6366f1', 'Himachal Pradesh': '#10b981', 'Jharkhand': '#d946ef', 'Karnataka': '#0ea5e9',
    'Kerala': '#f59e0b', 'Madhya Pradesh': '#84cc16', 'Maharashtra': '#e11d48', 'Manipur': '#2563eb',
    'Meghalaya': '#9333ea', 'Mizoram': '#ea580c', 'Nagaland': '#be123c', 'Odisha': '#4f46e5',
    'Punjab': '#ca8a04', 'Rajasthan': '#dc2626', 'Sikkim': '#059669', 'Tamil Nadu': '#db2777',
    'Telangana': '#1d4ed8', 'Tripura': '#7e22ce', 'Uttar Pradesh': '#fb923c', 'Uttarakhand': '#c026d3',
    'West Bengal': '#fbbf24', 'Delhi': '#ef4444',
    // Default/fallback colors for other regions
    'Andaman and Nicobar Islands': '#6b7280', 'Chandigarh': '#6b7280', 
    'Dadra and Nagar Haveli and Daman and Diu': '#6b7280', 'Jammu and Kashmir': '#6b7280',
    'Ladakh': '#6b7280', 'Lakshadweep': '#6b7280', 'Puducherry': '#6b7280',
};

// Expanded mock data
const stateComparisonData = [
  { year: '2020', 'Andhra Pradesh': 6.8, 'Assam': 4.1, 'Bihar': 5.2, 'Delhi': 15.1, 'Goa': 5.5, 'Gujarat': 9.2, 'Haryana': 16.5, 'Karnataka': 7.1, 'Kerala': 4.8, 'Maharashtra': 6.2, 'Punjab': 18.5, 'Rajasthan': 22.1, 'Tamil Nadu': 8.5, 'Uttar Pradesh': 6.5, 'West Bengal': 4.9 },
  { year: '2021', 'Andhra Pradesh': 6.5, 'Assam': 4.3, 'Bihar': 5.0, 'Delhi': 15.8, 'Goa': 5.2, 'Gujarat': 9.0, 'Haryana': 17.1, 'Karnataka': 7.4, 'Kerala': 4.6, 'Maharashtra': 6.5, 'Punjab': 19.1, 'Rajasthan': 22.5, 'Tamil Nadu': 8.8, 'Uttar Pradesh': 6.6, 'West Bengal': 4.7 },
  { year: '2022', 'Andhra Pradesh': 7.0, 'Assam': 4.0, 'Bihar': 5.4, 'Delhi': 16.2, 'Goa': 5.8, 'Gujarat': 9.5, 'Haryana': 17.8, 'Karnataka': 7.0, 'Kerala': 5.0, 'Maharashtra': 6.1, 'Punjab': 19.5, 'Rajasthan': 21.9, 'Tamil Nadu': 8.4, 'Uttar Pradesh': 6.4, 'West Bengal': 5.1 },
  { year: '2023', 'Andhra Pradesh': 6.9, 'Assam': 4.2, 'Bihar': 5.1, 'Delhi': 15.5, 'Goa': 5.4, 'Gujarat': 9.1, 'Haryana': 18.2, 'Karnataka': 7.2, 'Kerala': 4.9, 'Maharashtra': 5.9, 'Punjab': 20.2, 'Rajasthan': 22.8, 'Tamil Nadu': 8.9, 'Uttar Pradesh': 6.8, 'West Bengal': 5.0 },
  { year: '2024', 'Andhra Pradesh': 6.7, 'Assam': 4.4, 'Bihar': 5.3, 'Delhi': 15.9, 'Goa': 5.6, 'Gujarat': 9.4, 'Haryana': 18.9, 'Karnataka': 7.5, 'Kerala': 5.1, 'Maharashtra': 6.3, 'Punjab': 20.8, 'Rajasthan': 23.2, 'Tamil Nadu': 8.7, 'Uttar Pradesh': 6.7, 'West Bengal': 4.8 },
];


// --- SVG ICONS (self-contained components) ---
const DashboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>;
const ChatIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>;
const MapIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m0 10V7m0 10l-6 3" /></svg>;
const ReportIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const PredictionIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
const FilterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L12 14.414V19a1 1 0 01-1.447.894l-4-2A1 1 0 016 17v-2.586L3.293 6.707A1 1 0 013 6V4z" /></svg>;
const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;
const ChevronDownIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;
const ButtonSpinner = () => <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>;

// --- REUSABLE COMPONENTS ---

// Custom Tooltip for Charts
const CustomTooltipComponent = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 bg-[color:var(--color-bg-deep-indigo)]/80 backdrop-blur-sm shadow-lg rounded-md border border-[color:var(--color-accent-teal)]/30 text-sm">
          <p className="label text-[color:var(--color-text-primary)] font-bold">{label}</p>
          {payload.map((pld: any) => (
            <div key={pld.dataKey} style={{ color: pld.color || pld.payload.color }}>
                {`${pld.name || pld.dataKey} : ${pld.value}${pld.unit || ''}`}
            </div>
          ))}
        </div>
      );
    }
    return null;
};

// Base component for chart and data panels
const DashboardPanel: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
    <div className={`bg-[color:var(--color-bg-light-indigo)]/40 border border-[color:var(--color-accent-teal)]/20 rounded-lg p-4 shadow-lg flex flex-col ${className}`}>
        {children}
    </div>
);

const NotificationsPanel: React.FC<{
  notifications: Notification[];
  onClose: () => void;
  onMarkAllRead: () => void;
}> = ({ notifications, onClose, onMarkAllRead }) => {
  return (
    <div className="absolute top-16 right-4 w-80 bg-[color:var(--color-bg-mid-indigo)]/90 backdrop-blur-md border border-[color:var(--color-accent-teal)]/20 rounded-lg shadow-2xl z-50">
      <div className="p-3 border-b border-[color:var(--color-accent-teal)]/20 flex justify-between items-center">
        <h4 className="font-semibold">Notifications</h4>
        <button onClick={onMarkAllRead} className="text-xs text-[color:var(--color-accent-light-teal)] hover:underline">Mark all as read</button>
      </div>
      <div className="max-h-80 overflow-y-auto">
        {notifications.map(n => (
          <div key={n.id} className={`p-3 border-b border-[color:var(--color-accent-teal)]/10 ${!n.read ? 'bg-[color:var(--color-accent-teal)]/10' : ''}`}>
            <p className="font-semibold text-sm">{n.title}</p>
            <p className="text-xs text-[color:var(--color-text-secondary)] mt-1">{n.message}</p>
            <p className="text-right text-xs text-[color:var(--color-text-secondary)]/70 mt-2">{n.timestamp}</p>
          </div>
        ))}
      </div>
      <div className="p-2 text-center">
        <button onClick={onClose} className="text-xs text-[color:var(--color-text-secondary)] hover:text-white">Close</button>
      </div>
    </div>
  );
};


// --- DASHBOARD SUB-COMPONENTS ---

const Sidebar: React.FC<{ onNavigate: (view: AppView) => void; activeView: AppView; userRole: 'user' | 'admin' }> = ({ onNavigate, activeView, userRole }) => {
    const navItems = [
        ...(userRole === 'admin' ? [{ id: 'dashboard', name: 'Dashboard', icon: <DashboardIcon /> }] : []),
        { id: 'chat', name: 'Chatbot', icon: <ChatIcon /> },
        { id: 'states', name: 'States', icon: <MapIcon /> },
        ...(userRole === 'admin' ? [{ id: 'reports', name: 'Reports', icon: <ReportIcon /> }] : []),
        { id: 'predictions', name: 'Predictions', icon: <PredictionIcon /> },
    ];

    const getNavItemClass = (view: AppView) => {
        const baseClass = "flex items-center space-x-3 px-3 py-2 rounded-md transition-colors text-sm font-medium";
        if (view === activeView) {
            return `${baseClass} bg-[color:var(--color-accent-teal)]/20 text-[color:var(--color-accent-light-teal)]`;
        }
        return `${baseClass} text-[color:var(--color-text-secondary)] hover:bg-[color:var(--color-bg-light-indigo)]/50`;
    };

    return (
        <aside className="bg-[color:var(--color-bg-mid-indigo)]/50 p-4 space-y-8 col-span-1 hidden lg:flex flex-col">
            <div className="flex items-center space-x-2">
                 <svg viewBox="0 0 64 64" className="w-10 h-10"><defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="var(--color-accent-teal)"/><stop offset="100%" stopColor="#302B63"/></linearGradient></defs><path d="M32 2C16.5 2 4 17.5 4 32c0 14.5 24 30 25.8 31.4a4 4 0 004.4 0C36 62 60 46.5 60 32 60 17.5 47.5 2 32 2z" fill="url(#grad)"/><path d="M23 42 V 22 h 6 l 10 12 V 22 h 6 v 20 h -6 l -10 -12 v 12 z" fill="var(--color-text-primary)"/></svg>
                <h1 className="text-xl font-bold">NeerAI</h1>
            </div>
            <nav className="flex-1">
                <ul className="space-y-2">
                    {navItems.map(item => (
                        <li key={item.id}>
                            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(item.id as AppView); }} className={getNavItemClass(item.id as AppView)}>
                                {item.icon}
                                <span>{item.name}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="text-center text-xs text-[color:var(--color-text-secondary)]">
                &copy; 2024 Ministry of Jal Shakti
            </div>
        </aside>
    );
};

const Header: React.FC<{ onToggleNotifications: () => void; unreadCount: number }> = ({ onToggleNotifications, unreadCount }) => (
    <header className="p-4 flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold">Groundwater Dashboard</h2>
            <p className="text-sm text-[color:var(--color-text-secondary)]">Welcome back, Admin. Here's the latest data overview.</p>
        </div>
        <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
                <input type="text" placeholder="Search..." className="bg-[color:var(--color-bg-light-indigo)]/70 border border-[color:var(--color-accent-teal)]/20 rounded-md py-1.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-[color:var(--color-accent-teal)] focus:outline-none" />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--color-text-secondary)]"><SearchIcon /></div>
            </div>
            <button onClick={onToggleNotifications} className="relative text-[color:var(--color-text-secondary)] hover:text-[color:var(--color-text-primary)]">
                <BellIcon />
                {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500 ring-2 ring-[color:var(--color-bg-deep-indigo)]"></span>
                )}
            </button>
            <div className="h-8 w-8 rounded-full bg-[color:var(--color-accent-teal)]/50 flex items-center justify-center text-sm font-bold">A</div>
        </div>
    </header>
);

const FilterBar: React.FC<{
    selectedYear: string;
    onSelectedYearChange: (year: string) => void;
    selectedStates: string[];
    onSelectedStatesChange: (states: string[]) => void;
    selectedFilterState: string;
    onSelectedFilterStateChange: (state: string) => void;
    selectedFilterDistrict: string;
    onSelectedFilterDistrictChange: (district: string) => void;
    districtsForState: string[];
    onExport: () => void;
    isExporting: boolean;
}> = ({ 
    selectedYear,
    onSelectedYearChange,
    selectedStates, 
    onSelectedStatesChange,
    selectedFilterState,
    onSelectedFilterStateChange,
    selectedFilterDistrict,
    onSelectedFilterDistrictChange,
    districtsForState,
    onExport,
    isExporting
}) => {
    
    const [isStateDropdownOpen, setIsStateDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const handleStateToggle = (state: string) => {
        const newSelection = selectedStates.includes(state)
            ? selectedStates.filter(s => s !== state)
            : [...selectedStates, state];
        onSelectedStatesChange(newSelection);
    };
    
     useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsStateDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);


    return (
        <div className="px-4 pb-4 flex flex-wrap gap-2 items-center justify-between">
            <div className="flex items-center gap-2 flex-wrap">
                <FilterIcon />
                <span className="text-sm font-medium mr-2">Filters:</span>
                <div className="relative">
                    <select 
                        value={selectedYear}
                        onChange={(e) => onSelectedYearChange(e.target.value)}
                        className="appearance-none cursor-pointer bg-[color:var(--color-bg-light-indigo)]/70 border border-[color:var(--color-accent-teal)]/20 rounded-md py-1.5 pl-3 pr-8 text-xs focus:ring-2 focus:ring-[color:var(--color-accent-teal)] focus:outline-none">
                        <option value="2024">2024</option>
                        <option value="2023">2023</option>
                        <option value="2022">2022</option>
                    </select>
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"><ChevronDownIcon /></div>
                </div>

                {/* State Dropdown */}
                <div className="relative">
                    <select
                        value={selectedFilterState}
                        onChange={(e) => onSelectedFilterStateChange(e.target.value)}
                        className="appearance-none cursor-pointer bg-[color:var(--color-bg-light-indigo)]/70 border border-[color:var(--color-accent-teal)]/20 rounded-md py-1.5 pl-3 pr-8 text-xs focus:ring-2 focus:ring-[color:var(--color-accent-teal)] focus:outline-none"
                    >
                        <option value="">Select State</option>
                        {availableStates.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"><ChevronDownIcon /></div>
                </div>

                {/* District Dropdown */}
                 <div className="relative">
                    <select
                        value={selectedFilterDistrict}
                        onChange={(e) => onSelectedFilterDistrictChange(e.target.value)}
                        disabled={!selectedFilterState}
                        className="appearance-none cursor-pointer bg-[color:var(--color-bg-light-indigo)]/70 border border-[color:var(--color-accent-teal)]/20 rounded-md py-1.5 pl-3 pr-8 text-xs focus:ring-2 focus:ring-[color:var(--color-accent-teal)] focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <option value="">Select District</option>
                        {districtsForState.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"><ChevronDownIcon /></div>
                </div>
                
                {/* Multi-select state dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button onClick={() => setIsStateDropdownOpen(!isStateDropdownOpen)} className="flex items-center justify-between w-40 text-left bg-[color:var(--color-bg-light-indigo)]/70 border border-[color:var(--color-accent-teal)]/20 rounded-md py-1.5 pl-3 pr-2 text-xs focus:ring-2 focus:ring-[color:var(--color-accent-teal)] focus:outline-none">
                        <span>Compare States ({selectedStates.length})</span>
                        <ChevronDownIcon />
                    </button>
                    {isStateDropdownOpen && (
                        <div className="absolute top-full mt-1 w-48 bg-[color:var(--color-bg-mid-indigo)] border border-[color:var(--color-accent-teal)]/20 rounded-md shadow-lg z-10 p-2 max-h-60 overflow-y-auto">
                            {availableStates.map(state => (
                                <label key={state} className="flex items-center space-x-2 p-1.5 rounded-md hover:bg-[color:var(--color-bg-light-indigo)]/50 cursor-pointer">
                                    <input type="checkbox" checked={selectedStates.includes(state)} onChange={() => handleStateToggle(state)} className="form-checkbox h-4 w-4 rounded bg-[color:var(--color-bg-light-indigo)] border-[color:var(--color-accent-teal)]/50 text-[color:var(--color-accent-teal)] focus:ring-[color:var(--color-accent-teal)]" />
                                    <span className="text-xs">{state}</span>
                                </label>
                            ))}
                        </div>
                    )}
                </div>

            </div>
            <button
                onClick={onExport}
                disabled={isExporting}
                className="flex items-center gap-2 text-xs bg-[color:var(--color-accent-teal)] text-[color:var(--color-bg-deep-indigo)] font-semibold px-3 py-1.5 rounded-md hover:bg-[color:var(--color-accent-light-teal)] transition-colors disabled:opacity-70 disabled:cursor-not-allowed w-32 justify-center"
            >
                {isExporting ? <ButtonSpinner /> : <DownloadIcon />}
                <span>{isExporting ? 'Exporting...' : 'Export PDF'}</span>
            </button>
        </div>
    );
};

const KpiCard = ({ title, value, trend }: { title: string; value: string; trend: number }) => {
    const isPositive = trend >= 0;
    const trendColor = isPositive ? 'text-emerald-400' : 'text-red-400';
    return (
        <div className="bg-[color:var(--color-bg-light-indigo)]/40 border border-[color:var(--color-accent-teal)]/20 rounded-lg p-4">
            <p className="text-sm text-[color:var(--color-text-secondary)]">{title}</p>
            <p className="text-2xl font-bold my-1">{value}</p>
            <div className={`text-xs flex items-center ${trendColor}`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {isPositive ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 15l7-7 7 7" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />}
                </svg>
                <span>{Math.abs(trend)}% vs last month</span>
            </div>
        </div>
    );
};

const GroundwaterTrendChart = () => {
    const [brushRange, setBrushRange] = useState({ startIndex: 0, endIndex: longTermWellData.length - 1 });
    const handleBrushChange = useCallback((newRange: any) => {
        if (newRange) setBrushRange({ startIndex: newRange.startIndex, endIndex: newRange.endIndex });
    }, []);
    const resetZoom = () => setBrushRange({ startIndex: 0, endIndex: longTermWellData.length - 1 });
    const isZoomed = longTermWellData.length > 1 && (brushRange.startIndex !== 0 || brushRange.endIndex !== longTermWellData.length - 1);
    
    return (
        <DashboardPanel>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-md font-semibold text-[color:var(--color-text-primary)]">Long-term Trend for Well W114613079440301</h3>
                {isZoomed && <button onClick={resetZoom} className="px-2 py-0.5 text-xs bg-[color:var(--color-bg-mid-indigo)]/70 text-[color:var(--color-accent-light-teal)] rounded hover:bg-[color:var(--color-bg-mid-indigo)]">Reset Zoom</button>}
            </div>
            <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={longTermWellData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-accent-teal)" strokeOpacity={0.1} />
                        <XAxis dataKey="year" stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 1', 'dataMax + 1']} label={{ value: 'mbgl', angle: -90, position: 'insideLeft', fill: 'currentColor' }} />
                        <Tooltip content={<CustomTooltipComponent />} />
                        <Legend wrapperStyle={{fontSize: "12px"}} verticalAlign="top" height={36}/>
                        <defs>
                            <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="var(--color-accent-light-teal)" stopOpacity={0.8}/><stop offset="95%" stopColor="var(--color-accent-light-teal)" stopOpacity={0}/></linearGradient>
                        </defs>
                        <Line type="monotone" name="Water Level (mbgl)" dataKey="level" stroke="var(--color-accent-teal)" strokeWidth={2} dot={{r: 4}} activeDot={{r: 6}} />
                        <Area type="monotone" dataKey="level" stroke="none" fillOpacity={1} fill="url(#colorLevel)" />
                         <Brush dataKey="year" height={20} stroke="var(--color-accent-teal)" travellerWidth={10} fill="rgba(15, 12, 41, 0.5)" startIndex={brushRange.startIndex} endIndex={brushRange.endIndex} onChange={handleBrushChange}/>
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </DashboardPanel>
    );
};

const CategoryDistributionChart: React.FC<{ data: any[], title: string }> = ({ data, title }) => (
    <DashboardPanel>
        <h3 className="text-md font-semibold text-[color:var(--color-text-primary)] mb-4">{title}</h3>
        <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Tooltip content={<CustomTooltipComponent />} />
                    <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} label={({ name, percent }) => `${name} ${(Number(percent || 0) * 100).toFixed(0)}%`} labelLine={false}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} className="focus:outline-none" />
                        ))}
                    </Pie>
                    <Legend wrapperStyle={{fontSize: "12px", display: 'flex', justifyContent: 'center', flexWrap: 'wrap'}} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    </DashboardPanel>
);

const StateComparisonChart: React.FC<{ data: any[], states: string[] }> = ({ data, states }) => {
     return (
        <DashboardPanel>
            <h3 className="text-md font-semibold text-[color:var(--color-text-primary)] mb-4">State Comparison: Average Water Level (mbgl)</h3>
            <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-accent-teal)" strokeOpacity={0.1} />
                        <XAxis dataKey="year" stroke="currentColor" fontSize={12} />
                        <YAxis stroke="currentColor" fontSize={12} />
                        <Tooltip content={<CustomTooltipComponent />} />
                        <Legend wrapperStyle={{fontSize: "12px"}} />
                        {states.map(state => (
                            <Line key={state} type="monotone" dataKey={state} stroke={stateColors[state] || '#8884d8'} strokeWidth={2} dot={false} />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </DashboardPanel>
    );
};


// --- MAIN DASHBOARD PAGE ---
const DashboardPage: React.FC<DashboardPageProps> = ({ onLogout, userRole, onNavigate, activeView, onAddReport }) => {
    const [selectedYear, setSelectedYear] = useState('2024');
    const [selectedStates, setSelectedStates] = useState<string[]>(['Punjab', 'Rajasthan', 'Haryana']);
    const [selectedFilterState, setSelectedFilterState] = useState('');
    const [selectedFilterDistrict, setSelectedFilterDistrict] = useState('');
    const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [isExportingPdf, setIsExportingPdf] = useState(false);
    
    const [displayKpi, setDisplayKpi] = useState(kpiDataByState['Default']);
    const [displayCategory, setDisplayCategory] = useState(categoryDataByState['Default']);
    const [chartTitlePrefix, setChartTitlePrefix] = useState('National');
    
    const notificationsRef = useRef<HTMLDivElement>(null);
    const unreadCount = notifications.filter(n => !n.read).length;

    const districtsForState = selectedFilterState ? indianDistricts[selectedFilterState] || [] : [];
    
    useEffect(() => {
        const stateKey = selectedFilterState || 'Default';
        
        setDisplayKpi(kpiDataByState[stateKey] || kpiDataByState['Default']);
        setDisplayCategory(categoryDataByState[stateKey] || categoryDataByState['Default']);
        setChartTitlePrefix(selectedFilterState || 'National');
    }, [selectedFilterState]);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
          setIsNotificationsOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleFilterStateChange = (state: string) => {
        setSelectedFilterState(state);
        setSelectedFilterDistrict(''); // Reset district
    };
    
    const handleExportPdf = async () => {
        setIsExportingPdf(true);
        try {
            await exportDashboardToPDF('dashboard-content', `NeerAI_Dashboard_Report_${new Date().toISOString().split('T')[0]}`);
        } catch (error) {
            console.error("PDF Export failed:", error);
            alert("Failed to export dashboard as PDF. Please try again.");
        } finally {
            setIsExportingPdf(false);
        }
    };
    
    const handleMarkAllRead = () => {
      setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    return (
        <div className="flex h-screen w-screen text-base">
            <Sidebar onNavigate={onNavigate} activeView={activeView} userRole={userRole} />
            <main className="flex-1 flex flex-col bg-transparent overflow-y-auto">
                 <div className="relative">
                    <Header onToggleNotifications={() => setIsNotificationsOpen(prev => !prev)} unreadCount={unreadCount} />
                    {isNotificationsOpen && (
                      <div ref={notificationsRef}>
                        <NotificationsPanel 
                          notifications={notifications} 
                          onClose={() => setIsNotificationsOpen(false)}
                          onMarkAllRead={handleMarkAllRead}
                        />
                      </div>
                    )}
                </div>
                 <FilterBar 
                    selectedYear={selectedYear}
                    onSelectedYearChange={setSelectedYear}
                    selectedStates={selectedStates}
                    onSelectedStatesChange={setSelectedStates}
                    selectedFilterState={selectedFilterState}
                    onSelectedFilterStateChange={handleFilterStateChange}
                    selectedFilterDistrict={selectedFilterDistrict}
                    onSelectedFilterDistrictChange={(d) => setSelectedFilterDistrict(d)}
                    districtsForState={districtsForState}
                    onExport={handleExportPdf}
                    isExporting={isExportingPdf}
                />

                {/* Main Content Grid */}
                <div id="dashboard-content" className="flex-1 p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                     {/* KPIs */}
                    <div className="col-span-1 md:col-span-2 lg:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <KpiCard title="Total Groundwater Recharge" value={displayKpi.recharge.value} trend={displayKpi.recharge.trend} />
                        <KpiCard title="Total Groundwater Extraction" value={displayKpi.extraction.value} trend={displayKpi.extraction.trend} />
                        <KpiCard title="Stage of Development" value={displayKpi.stageOfDevelopment.value} trend={displayKpi.stageOfDevelopment.trend} />
                    </div>

                    {/* Time Series Chart */}
                    <div className="col-span-1 md:col-span-2 lg:col-span-4">
                        <GroundwaterTrendChart />
                    </div>

                     {/* Smaller Charts */}
                    <div className="col-span-1 md:col-span-1 lg:col-span-2">
                        <CategoryDistributionChart data={displayCategory} title={`Catalog Status - ${chartTitlePrefix}`} />
                    </div>
                     <div className="col-span-1 md:col-span-1 lg:col-span-2">
                        <StateComparisonChart data={stateComparisonData} states={selectedStates} />
                    </div>
                </div>
            </main>
        </div>
    );
};

// FIX: Added default export to the component.
export default DashboardPage;
