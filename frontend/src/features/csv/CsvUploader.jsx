import React from 'react';

const CsvUploader = ({
  file,
  rows,
  inputRef,
  isDragging,
  onFileChange,
  onDrop,
  onDragOver,
  onDragLeave,
  onUseDemoData,
}) => (
  <div className="space-y-4">
    {/* Drop zone */}
    <label
      className={[
        'flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200',
        isDragging
          ? 'border-violet-400 bg-violet-50'
          : 'border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50/30',
      ].join(' ')}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        onChange={onFileChange}
        className="hidden"
      />
      <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${isDragging ? 'bg-violet-100' : 'bg-slate-100'}`}>
        <svg xmlns="http://www.w3.org/2000/svg" className={`w-6 h-6 ${isDragging ? 'text-violet-600' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-slate-700">
          {isDragging ? 'Drop your CSV here' : 'Drag & drop your CSV file'}
        </p>
        <p className="text-xs text-slate-400 mt-0.5">or <span className="text-violet-600 underline">browse files</span> — CSV only</p>
      </div>
    </label>

    {/* File info */}
    {file && (
      <div className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl border border-slate-200 shadow-sm animate-fade-in">
        <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-800 truncate">{file.name}</p>
          <p className="text-xs text-slate-500">{rows.length} rows detected</p>
        </div>
        <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">Ready</span>
      </div>
    )}

    {/* Demo data link */}
    {!file && (
      <p className="text-center text-xs text-slate-400">
        Don't have a CSV?{' '}
        <button
          onClick={onUseDemoData}
          className="text-violet-600 font-medium hover:underline"
        >
          Use demo data →
        </button>
      </p>
    )}
  </div>
);

export default CsvUploader;
