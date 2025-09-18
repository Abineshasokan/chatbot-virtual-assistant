import React, { useState, useEffect } from 'react';
import { Report } from '../../types';
import CloseIcon from '../icons/CloseIcon';

interface EditReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: Report | null;
  onSave: (updatedReport: Report) => void;
}

const EditReportModal: React.FC<EditReportModalProps> = ({ isOpen, onClose, report, onSave }) => {
  const [formData, setFormData] = useState<Report | null>(null);

  useEffect(() => {
    setFormData(report);
  }, [report]);

  if (!isOpen || !formData) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => prev ? { ...prev, [name]: value } : null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      onSave(formData);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-[color:var(--color-bg-mid-indigo)]/80 border border-[color:var(--color-accent-teal)]/20 rounded-2xl shadow-2xl p-6 w-full max-w-lg text-white" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Edit Report</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-[color:var(--color-bg-light-indigo)]">
            <CloseIcon />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[color:var(--color-text-secondary)] mb-1">Report Name</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full text-sm bg-[color:var(--color-bg-light-indigo)] border-[color:var(--color-accent-teal)]/20 rounded-md p-2 focus:ring-2 focus:ring-[color:var(--color-accent-teal)]" required />
          </div>
          <div>
            <label htmlFor="state" className="block text-sm font-medium text-[color:var(--color-text-secondary)] mb-1">State / Region</label>
            <input type="text" id="state" name="state" value={formData.state} onChange={handleChange} className="w-full text-sm bg-[color:var(--color-bg-light-indigo)] border-[color:var(--color-accent-teal)]/20 rounded-md p-2 focus:ring-2 focus:ring-[color:var(--color-accent-teal)]" required />
          </div>
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-[color:var(--color-text-secondary)] mb-1">Status</label>
            <select id="status" name="status" value={formData.status} onChange={handleChange} className="w-full text-sm bg-[color:var(--color-bg-light-indigo)] border-[color:var(--color-accent-teal)]/20 rounded-md p-2 focus:ring-2 focus:ring-[color:var(--color-accent-teal)] cursor-pointer">
              <option>Completed</option>
              <option>Processing</option>
              <option>Failed</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold rounded-md bg-[color:var(--color-bg-light-indigo)]/70 hover:bg-[color:var(--color-bg-light-indigo)]">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-semibold rounded-md bg-[color:var(--color-accent-teal)] text-[color:var(--color-bg-deep-indigo)] hover:bg-[color:var(--color-accent-light-teal)]">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditReportModal;
