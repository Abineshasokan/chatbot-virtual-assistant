
import React, { useState, useRef } from 'react';
import * as pdfjsLib from 'pdfjs-dist/build/pdf';
import DatabaseIcon from './icons/DatabaseIcon';
import ButtonSpinner from './icons/ButtonSpinner';
import { indianDistricts } from '../constants/districts';

// Set the workerSrc for pdf.js to load the worker script from the CDN.
// This is necessary for the library to process PDFs in a separate thread.
const PDF_WORKER_SRC = 'https://aistudiocdn.com/pdfjs-dist@^4.5.136/build/pdf.worker.mjs';
pdfjsLib.GlobalWorkerOptions.workerSrc = PDF_WORKER_SRC;

interface AdminDataUploaderProps {
  onKnowledgeUpdate: (text: string, state?: string, district?: string) => void;
}

const AdminDataUploader: React.FC<AdminDataUploaderProps> = ({ onKnowledgeUpdate }) => {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');

  const availableStates = Object.keys(indianDistricts);
  const districtsForState = selectedState ? indianDistricts[selectedState] || [] : [];

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedState(e.target.value);
    setSelectedDistrict(''); // Reset district on state change
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        setStatus('Error: Please select a PDF file.');
        setFile(null);
        return;
      }
      setFile(selectedFile);
      setStatus('');
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setStatus('Please select a PDF file first.');
      return;
    }
    setIsUploading(true);
    setStatus(`Reading PDF '${file.name}'...`);

    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        if (event.target?.result) {
          try {
            const typedArray = new Uint8Array(event.target.result as ArrayBuffer);
            const pdf = await pdfjsLib.getDocument(typedArray).promise;
            let fullText = '';
            
            setStatus(`Processing ${pdf.numPages} pages...`);

            for (let i = 1; i <= pdf.numPages; i++) {
              const page = await pdf.getPage(i);
              const textContent = await page.getTextContent();
              const pageText = textContent.items.map(item => ('str' in item ? item.str : '')).join(' ');
              fullText += pageText + '\n\n';
            }

            onKnowledgeUpdate(fullText, selectedState, selectedDistrict);
            setStatus(`Knowledge base updated successfully.`);

          } catch (pdfError) {
            console.error('Error parsing PDF:', pdfError);
            setStatus('Error: Could not read the PDF file.');
          } finally {
            setIsUploading(false);
            setFile(null);
            if (fileInputRef.current) {
              fileInputRef.current.value = '';
            }
            setSelectedState('');
            setSelectedDistrict('');
            setTimeout(() => setStatus(''), 5000);
          }
        }
      };
      reader.onerror = () => {
        setStatus('Error: Failed to read file.');
        setIsUploading(false);
      };
      reader.readAsArrayBuffer(file);

    } catch (error) {
      console.error('File upload error:', error);
      setStatus('An unexpected error occurred during upload.');
      setIsUploading(false);
    }
  };

  return (
    <div className="pt-4 border-t border-[color:var(--color-accent-teal)]/20">
      <h3 className="flex items-center text-sm font-bold text-[color:var(--color-text-secondary)] mb-2">
        <DatabaseIcon />
        <span>Update AI Knowledge</span>
      </h3>
      <div className="space-y-3 p-2 bg-[color:var(--color-bg-light-indigo)]/40 rounded-md">
        <p className="text-xs text-[color:var(--color-text-secondary)]">
          Upload a report (PDF) to update data. Optionally, specify a location.
        </p>

        <div className="space-y-2">
            <div>
                <label htmlFor="state-select-uploader" className="sr-only">Select State</label>
                <select
                    id="state-select-uploader"
                    value={selectedState}
                    onChange={handleStateChange}
                    className="w-full text-xs bg-[color:var(--color-bg-light-indigo)] border-[color:var(--color-accent-teal)]/20 rounded-md p-2 focus:ring-2 focus:ring-[color:var(--color-accent-teal)] cursor-pointer text-[color:var(--color-text-primary)]"
                    disabled={isUploading}
                >
                    <option value="">Select State (Optional)</option>
                    {availableStates.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
            <div>
                <label htmlFor="district-select-uploader" className="sr-only">Select District</label>
                <select
                    id="district-select-uploader"
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    disabled={!selectedState || isUploading}
                    className="w-full text-xs bg-[color:var(--color-bg-light-indigo)] border-[color:var(--color-accent-teal)]/20 rounded-md p-2 focus:ring-2 focus:ring-[color:var(--color-accent-teal)] cursor-pointer text-[color:var(--color-text-primary)] disabled:opacity-50"
                >
                    <option value="">Select District (Optional)</option>
                    {districtsForState.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
            </div>
        </div>

        <input 
          id="knowledge-upload"
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="block w-full text-sm text-[color:var(--color-text-secondary)] file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[color:var(--color-bg-light-indigo)] file:text-[color:var(--color-accent-light-teal)] hover:file:bg-[color:var(--color-bg-deep-indigo)] transition-colors"
          disabled={isUploading}
        />
        <button
          onClick={handleUpload}
          disabled={!file || isUploading}
          className="w-full mt-2 px-3 py-2 text-sm font-medium text-[color:var(--color-bg-deep-indigo)] bg-[color:var(--color-accent-teal)] rounded-md hover:bg-[color:var(--color-accent-light-teal)] transition-colors disabled:bg-[color:var(--color-accent-teal)]/40 disabled:text-[color:var(--color-text-secondary)] disabled:cursor-not-allowed flex justify-center items-center"
        >
          {isUploading ? (
            <>
              <ButtonSpinner />
              <span className="ml-2">Processing...</span>
            </>
          ) : (
            'Upload & Update'
          )}
        </button>
        {status && (
          <p className={`text-xs text-center px-2 py-1 rounded-md ${status.startsWith('Error') ? 'text-red-300 bg-red-900/50' : 'text-green-300 bg-green-900/50'}`}>
            {status}
          </p>
        )}
      </div>
    </div>
  );
};

export default AdminDataUploader;