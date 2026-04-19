import React from 'react';
import Textarea from '../../components/Textarea';
import Button from '../../components/Button';

const SUGGESTIONS = [
  'AI project management tool for remote engineering teams',
  'Personalized meal kit delivery for busy parents',
  'SaaS analytics dashboard for e-commerce stores',
  'B2B outreach automation for sales teams',
];

const InputSection = ({ prompt, onChange, onGenerate, loading }) => {
  const isEmpty = !prompt.trim();

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-base font-semibold text-slate-900">Describe your product &amp; audience</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Give Moxsend a clear description and it'll generate professional email variations instantly.
        </p>
      </div>

      {/* Textarea */}
      <Textarea
        value={prompt}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. AI-powered sales tool for SaaS companies targeting mid-market B2B teams who struggle with manual outreach..."
        rows={4}
        maxLength={500}
        disabled={loading}
      />

      {/* Quick suggestions */}
      {!prompt && (
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => onChange(s)}
              className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-600 hover:bg-violet-100 hover:text-violet-700 transition-all duration-150 border border-slate-200 hover:border-violet-200"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Generate button */}
      <Button
        fullWidth
        size="lg"
        loading={loading}
        disabled={isEmpty}
        onClick={onGenerate}
        className="mt-1"
      >
        {loading ? 'Generating emails…' : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Generate Email
          </>
        )}
      </Button>
    </section>
  );
};

export default InputSection;
