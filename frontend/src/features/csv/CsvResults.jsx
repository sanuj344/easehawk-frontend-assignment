import React from 'react';
import toast from 'react-hot-toast';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { copyToClipboard } from '../../utils/clipboard';

const CsvResults = ({ rows, outputs }) => {
  if (!outputs.length) return null;

  return (
    <div className="space-y-3 animate-fade-in">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">Generated Emails</p>
        <span className="text-xs text-slate-400">{outputs.length} emails ready</span>
      </div>

      {outputs.map((output, i) => {
        const row = rows.find((r) => r.id === output.rowId) || rows[i];
        return (
          <Card key={output.rowId} hoverable className="space-y-3 animate-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
            {/* Contact info */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                {row?.first_name?.[0]}{row?.last_name?.[0]}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {row?.first_name} {row?.last_name}
                  <span className="text-slate-400 font-normal ml-1.5">·</span>
                  <span className="text-xs text-slate-500 font-normal ml-1.5">{row?.role} at {row?.company}</span>
                </p>
                <p className="text-xs text-violet-600 font-mono">{row?.email}</p>
              </div>
            </div>

            {/* Subject */}
            <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2">
              <span className="text-xs text-slate-400 font-semibold">Subject: </span>
              <span className="text-xs text-slate-800 font-medium">{output.subject}</span>
            </div>

            {/* Body preview */}
            <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{output.body}</p>

            {/* Actions */}
            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => copyToClipboard(`Subject: ${output.subject}\n\n${output.body}`, toast)}
              >
                Copy Email
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default CsvResults;
