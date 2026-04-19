import { useState } from 'react';
import { generateEmails, improveEmail } from '../data/mockData';

export const useEmailGeneration = () => {
  const [prompt, setPrompt]           = useState('');
  const [variations, setVariations]   = useState([]);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState(null);
  const [generated, setGenerated]     = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setVariations([]);
    try {
      const results = await generateEmails(prompt);
      setVariations(results);
      setGenerated(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    handleGenerate();
  };

  return {
    prompt, setPrompt,
    variations, setVariations,
    loading, error,
    generated,
    handleGenerate, handleRetry,
    improveEmail,
  };
};
