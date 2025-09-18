
import React, { useState } from 'react';
import UploadIcon from './icons/UploadIcon';
import ButtonSpinner from './icons/ButtonSpinner';
import { Report } from '../types';

interface UploadReportPanelProps {
  onAddReport: (report: Omit<Report, 'id' | 'date'>) => void;
}

const UploadReportPanel: React.FC<UploadReportPanelProps> = ({ onAddReport }) => {
  const [name, setName] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState<'Completed' | 'Processing' | 'Failed'>('Completed');
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !state) {
      setMessage('Error: Name and State are required.');
      return;
    }
    setIsUploading(true);
    setMessage('Uploading report...');
    
    // Simulate upload delay
    setTimeout(() => {
      onAddReport({ name, state, status });
      setIsUploading(false);
      setMessage('Report added successfully!');
      setName('');
      setState('');
      setStatus('Completed');
      setTimeout(() => setMessage(''), 3000);
    }, 1000);
  };

  return (
    <div className="pt-4 border-t border-[color:var(--color-accent-teal)]/20">
      <h3 className="flex items-center text-sm font-bold text-[color:var(--color-text-secondary)] mb-2">
        <UploadIcon />
        <span>Upload Generated Report</span>
      </h3>
      <form onSubmit={handleSubmit} className="space-y-3 p-2 bg-[color:var(--color-bg-light-indigo)]/40 rounded-md">
        <p className="text-xs text-[color:var(--color-text-secondary)]">
          Manually add a new report to the generated reports list.
        </p>
        <div>
          <label htmlFor="report-name" className="sr-only">Report Name</label>
          <input type="text" id="report-name" value={name} onChange={e => setName(e.target.value)} placeholder="Report Name" className="w-full text-xs bg-[color:var(--color-bg-light-indigo)] border-[color:var(--color-accent-teal)]/20 rounded-md p-2 focus:ring-2 focus:ring-[color:var(--color-accent-teal)]" disabled={isUploading} />
        </div>
        <div>
          <label htmlFor="report-state" className="sr-only">State/Region</label>
          <input type="text" id="report-state" value={state} onChange={e => setState(e.target.value)} placeholder="State / Region" className="w-full text-xs bg-[color:var(--color-bg-light-indigo)] border-[color:var(--color-accent-teal)]/20 rounded-md p-2 focus:ring-2 focus:ring-[color:var(--color-accent-teal)]" disabled={isUploading} />
        </div>
        <div>
          <label htmlFor="report-status" className="sr-only">Status</label>
          <select id="report-status" value={status} onChange={e => setStatus(e.target.value as any)} className="w-full text-xs bg-[color:var(--color-bg-light-indigo)] border-[color:var(--color-accent-teal)]/20 rounded-md p-2 focus:ring-2 focus:ring-[color:var(--color-accent-teal)] cursor-pointer" disabled={isUploading}>
            <option>Completed</option>
            <option>Processing</option>
            <option>Failed</option>
          </select>
        </div>
        <button type="submit" disabled={isUploading || !name || !state} className="w-full mt-2 px-3 py-2 text-sm font-medium text-[color:var(--color-bg-deep-indigo)] bg-[color:var(--color-accent-teal)] rounded-md hover:bg-[color:var(--color-accent-light-teal)] transition-colors disabled:bg-[color:var(--color-accent-teal)]/40 disabled:text-[color:var(--color-text-secondary)] disabled:cursor-not-allowed flex justify-center items-center">
          {isUploading ? <><ButtonSpinner /><span className="ml-2">Adding...</span></> : 'Add Report'}
        </button>
        {message && (
          <p className={`text-xs text-center px-2 py-1 rounded-md ${message.startsWith('Error') ? 'text-red-300 bg-red-900/50' : 'text-green-300 bg-green-900/50'}`}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default UploadReportPanel;