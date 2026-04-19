import React from 'react';
import toast from 'react-hot-toast';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { copyToClipboard } from '../../utils/clipboard';

const EmailPanel = ({ label, variation, accent }) => (
  <div className={`flex-1 rounded-xl border p-4 space-y-3 ${accent}`}>
    <div className="flex items-center gap-2">
      <span className="text-xs font-bold uppercase tracking-widest text-current opacity-60">{label}</span>
    </div>
    <div>
      <p className="text-xs font-semibold text-slate-500 mb-1.5">Subject Lines</p>
      {variation.subjectLines.map((s, i) => (
        <p key={i} className="text-xs text-slate-700 mb-1 font-medium">• {s}</p>
      ))}
    </div>
    <div>
      <p className="text-xs font-semibold text-slate-500 mb-1.5">Body</p>
      <div className="max-h-64 overflow-y-auto">
        <pre className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed font-sans">
          {variation.body}
        </pre>
      </div>
    </div>
    <Button
      variant="secondary"
      size="sm"
      onClick={() => copyToClipboard(variation.body, toast)}
    >
      Copy
    </Button>
  </div>
);

const CompareView = ({ comparison, onClose }) => {
  if (!comparison) return null;

  return (
    <div className="animate-slide-up">
      <Card className="">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Before vs After Comparison</h3>
            <p className="text-xs text-slate-500 mt-0.5">AI improvements highlighted for {comparison.before.label}</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 transition-colors p-1 rounded-lg hover:bg-slate-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Diff banner */}
        <div className="flex items-center gap-2 text-xs bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-emerald-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-emerald-700 font-medium">Moxsend improved open rates, urgency, and personalization</span>
        </div>

        {/* Side-by-side panels */}
        <div className="flex flex-col sm:flex-row gap-4">
          <EmailPanel
            label="Original"
            variation={comparison.before}
            accent="border-slate-200 bg-slate-50"
          />
          <div className="hidden sm:flex items-center justify-center">
            <div className="flex flex-col items-center gap-1">
              <div className="w-px h-10 bg-slate-200" />
              <div className="w-7 h-7 rounded-full bg-violet-100 border border-violet-200 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
              <div className="w-px h-10 bg-slate-200" />
            </div>
          </div>
          <EmailPanel
            label="Improved"
            variation={comparison.after}
            accent="border-emerald-200 bg-emerald-50"
          />
        </div>
      </Card>
    </div>
  );
};

export default CompareView;
