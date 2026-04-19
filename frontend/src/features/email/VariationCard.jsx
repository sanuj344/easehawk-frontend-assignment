import React, { useState } from 'react';
import toast from 'react-hot-toast';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import { copyToClipboard } from '../../utils/clipboard';

const SubjectTag = ({ text }) => (
  <div className="flex items-center gap-2 p-2 pl-3 rounded-lg bg-slate-50 border border-slate-200 group">
    <span className="text-xs text-slate-700 flex-1">{text}</span>
    <button
      onClick={() => copyToClipboard(text, toast)}
      className="text-slate-400 hover:text-violet-600 transition-colors p-0.5 rounded opacity-0 group-hover:opacity-100"
      title="Copy subject"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
      </svg>
    </button>
  </div>
);

const VariationCard = ({ variation, onImprove, improving }) => {
  const [expanded, setExpanded] = useState(true);
  const isBest = !!variation.badge;

  const handleCopyBody = () => copyToClipboard(variation.body, toast);

  return (
    <Card
      highlighted={isBest}
      className="space-y-4 animate-slide-up"
    >
      {/* Card header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-slate-800">{variation.label}</h3>
          {isBest && (
            <Badge variant="violet">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Best Pick
            </Badge>
          )}
        </div>
        <button
          onClick={() => setExpanded((p) => !p)}
          className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1 transition-colors"
        >
          {expanded ? 'Collapse' : 'Expand'}
          <svg xmlns="http://www.w3.org/2000/svg" className={`w-3.5 h-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {expanded && (
        <>
          {/* Personalized Line */}
          <div className="rounded-lg bg-violet-50 border border-violet-100 px-3 py-2">
            <p className="text-xs font-semibold text-violet-600 mb-1">✦ Personalized Opening</p>
            <p className="text-xs text-violet-800 leading-relaxed">{variation.personalizedLine}</p>
          </div>

          {/* Subject Lines */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Subject Lines</p>
            {variation.subjectLines.map((s, i) => (
              <SubjectTag key={i} text={s} />
            ))}
          </div>

          {/* Email Body */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Email Body</p>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 max-h-52 overflow-y-auto">
              <pre className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed font-sans">
                {variation.body}
              </pre>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2 pt-1">
            <Button variant="secondary" size="sm" onClick={handleCopyBody}
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                </svg>
              }
            >
              Copy Email
            </Button>
            <Button
              variant="ghost"
              size="sm"
              loading={improving}
              onClick={() => onImprove(variation)}
              icon={
                !improving && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                )
              }
            >
              {improving ? 'Improving…' : 'Improve this email'}
            </Button>
          </div>
        </>
      )}
    </Card>
  );
};

export default VariationCard;
