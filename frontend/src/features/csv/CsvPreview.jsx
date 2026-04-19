import React from 'react';

const CsvPreview = ({ rows }) => {
  if (!rows.length) return null;

  const headers = Object.keys(rows[0]).filter((h) => h !== 'id');

  return (
    <div className="animate-fade-in space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">Contact Preview</p>
        <span className="text-xs text-slate-400">{rows.length} contacts loaded</span>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="px-4 py-2.5 text-left font-semibold text-slate-500 w-8">#</th>
              {headers.map((h) => (
                <th key={h} className="px-4 py-2.5 text-left font-semibold text-slate-500 capitalize whitespace-nowrap">
                  {h.replace(/_/g, ' ')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={row.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-2.5 text-slate-400 font-mono">{idx + 1}</td>
                {headers.map((h) => (
                  <td key={h} className="px-4 py-2.5 text-slate-700 whitespace-nowrap">
                    {h === 'email' ? (
                      <span className="font-mono text-violet-600">{row[h]}</span>
                    ) : (
                      row[h]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CsvPreview;
