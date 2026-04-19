import React, { useState } from 'react';
import { useEmailGeneration } from '../hooks/useEmailGeneration';
import InputSection from '../features/email/InputSection';
import VariationCard from '../features/email/VariationCard';
import CompareView from '../features/email/CompareView';
import ErrorState from '../components/ErrorState';
import { EmailSkeletons } from '../components/Loader';

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
    <div className="w-16 h-16 rounded-2xl bg-violet-100 flex items-center justify-center mb-4">
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    </div>
    <h3 className="text-base font-semibold text-slate-700 mb-1.5">Your emails will appear here</h3>
    <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
      Describe your product and audience above, then hit <strong>Generate Email</strong> to get 3 AI-crafted variations.
    </p>
  </div>
);

const HomePage = () => {
  const {
    prompt, setPrompt,
    variations,
    loading, error,
    generated,
    handleGenerate, handleRetry,
    improveEmail,
  } = useEmailGeneration();

  const [improvingId, setImprovingId]         = useState(null);
  const [comparison, setComparison]           = useState(null);

  const handleImprove = async (variation) => {
    setImprovingId(variation.id);
    setComparison(null);
    try {
      const result = await improveEmail(variation);
      setComparison(result);
    } finally {
      setImprovingId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Page header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          AI Email Generator
        </h1>
        <p className="text-sm text-slate-500">
          Describe your product and audience — Moxsend writes personalized emails in seconds.
        </p>
      </div>

      {/* Two-column layout on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left: Input */}
        <div className="lg:col-span-2 space-y-4">
          <InputSection
            prompt={prompt}
            onChange={setPrompt}
            onGenerate={handleGenerate}
            loading={loading}
          />

          {/* Stats hints */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Avg open rate', value: '+34%' },
              { label: 'Time saved', value: '8 hrs/wk' },
              { label: 'Teams using', value: '12,000+' },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl border border-slate-200 shadow-sm p-3 text-center">
                <p className="text-base font-bold text-violet-600">{s.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Output */}
        <div className="lg:col-span-3 space-y-4">
          {loading && <EmailSkeletons />}

          {error && !loading && (
            <ErrorState message={error} onRetry={handleRetry} />
          )}

          {!loading && !error && generated && (
            <>
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-700">
                  {variations.length} Variations Generated
                </p>
                <span className="text-xs text-slate-400">Click "Improve" to refine any variation</span>
              </div>

              {/* Compare view */}
              {comparison && (
                <CompareView
                  comparison={comparison}
                  onClose={() => setComparison(null)}
                />
              )}

              {/* Variation cards */}
              {variations.map((v, i) => (
                <div
                  key={v.id}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <VariationCard
                    variation={v}
                    onImprove={handleImprove}
                    improving={improvingId === v.id}
                  />
                </div>
              ))}
            </>
          )}

          {!loading && !error && !generated && <EmptyState />}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
