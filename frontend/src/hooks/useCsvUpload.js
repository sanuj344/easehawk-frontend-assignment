import { useState, useRef } from 'react';
import { mockCsvRows, generateCsvOutputs } from '../data/mockData';
import { parseCsvText } from '../utils/parseCsv';

export const useCsvUpload = () => {
  const [file, setFile]           = useState(null);
  const [rows, setRows]           = useState([]);
  const [outputs, setOutputs]     = useState([]);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState(null);
  const [generated, setGenerated] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef                  = useRef(null);

  const processFile = (uploadedFile) => {
    if (!uploadedFile) return;
    if (!uploadedFile.name.endsWith('.csv')) {
      setError('Please upload a valid CSV file.');
      return;
    }
    setError(null);
    setOutputs([]);
    setGenerated(false);
    setFile(uploadedFile);

    const reader = new FileReader();
    reader.onload = (e) => {
      const parsed = parseCsvText(e.target.result);
      setRows(parsed.length > 0 ? parsed : mockCsvRows);
    };
    reader.readAsText(uploadedFile);
  };

  const handleFileChange = (e) => processFile(e.target.files[0]);
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    processFile(e.dataTransfer.files[0]);
  };

  const useDemoData = () => {
    setFile({ name: 'demo_contacts.csv', size: 1200 });
    setRows(mockCsvRows);
    setOutputs([]);
    setGenerated(false);
    setError(null);
  };

  const handleGenerate = async () => {
    if (rows.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const results = await generateCsvOutputs(rows);
      setOutputs(results);
      setGenerated(true);
    } catch (err) {
      setError(err.message || 'Failed to generate emails.');
    } finally {
      setLoading(false);
    }
  };

  return {
    file, rows, outputs, loading, error, generated, isDragging, inputRef,
    setIsDragging,
    handleFileChange, handleDrop, useDemoData, handleGenerate,
  };
};
