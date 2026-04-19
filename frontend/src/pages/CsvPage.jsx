import React from 'react';
import { useCsvUpload } from '../hooks/useCsvUpload';
import CsvUploader from '../features/csv/CsvUploader';
import CsvPreview from '../features/csv/CsvPreview';
import CsvResults from '../features/csv/CsvResults';
import Button from '../components/Button';
import ErrorState from '../components/ErrorState';
import { SkeletonBlock } from '../components/Loader';

const BulkSkeletons = () => (
  <div className="space-y-3 animate-fade-in">
    <div className="flex items-center gap-2 mb-2">
      <div className="h-4 w-4 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
      <p className="text-sm text-slate-500">Generating emails for all contacts…</p>
    </div>
    {[0, 1, 2].map((i) => (
      <div key={i} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <div className="flex items-center gap-3">
          <SkeletonBlock className="w-8 h-8 rounded-full" />
          <div className="space-y-1.5 flex-1">
            <SkeletonBlock className="h-4 w-40" />
            <SkeletonBlock className="h-3 w-28" />
          </div>
        </div>
        <SkeletonBlock className="h-8 w-full rounded-lg" />
        <SkeletonBlock className="h-12 w-full rounded-lg" />
      </div>
    ))}
  </div>
);

const CsvPage = () => {
  const {
    file, rows, outputs, loading, error, generated, isDragging, inputRef,
    setIsDragging,
    handleFileChange, handleDrop, useDemoData, handleGenerate,
  } = useCsvUpload();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">CSV Bulk Upload</h1>
        <p className="text-sm text-slate-500">
          Upload a CSV of contacts and Moxsend generates a personalized email for each row.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left: Upload + Preview */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Upload Contacts</h2>
              <p className="text-xs text-slate-500 mt-0.5">CSV should include: first_name, last_name, company, email, role</p>
            </div>

            <CsvUploader
              file={file}
              rows={rows}
              inputRef={inputRef}
              isDragging={isDragging}
              onFileChange={handleFileChange}
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onUseDemoData={useDemoData}
            />

            {rows.length > 0 && (
              <Button
                fullWidth
                loading={loading}
                disabled={loading || generated}
                onClick={handleGenerate}
                size="lg"
              >
                {loading
                  ? 'Generating…'
                  : generated
                  ? '✓ Emails Generated'
                  : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Generate All {rows.length} Emails
                    </>
                  )
                }
              </Button>
            )}

            {generated && rows.length > 0 && (
              <button
                onClick={useDemoData}
                className="w-full text-xs text-slate-400 hover:text-violet-600 text-center transition-colors"
              >
                ↩ Reset and upload another file
              </button>
            )}
          </div>

          {/* Column guide */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-2">
            <p className="text-xs font-semibold text-slate-600">Expected CSV Columns</p>
            {['first_name', 'last_name', 'company', 'email', 'role'].map((col) => (
              <div key={col} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                <span className="text-xs font-mono text-slate-700">{col}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3 space-y-5">
          {/* Preview table */}
          {rows.length > 0 && !generated && !loading && (
            <CsvPreview rows={rows} />
          )}

          {loading && <BulkSkeletons />}

          {error && !loading && (
            <ErrorState message={error} onRetry={handleGenerate} />
          )}

          {generated && !loading && (
            <CsvResults rows={rows} outputs={outputs} />
          )}

          {!rows.length && !loading && (
            <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-600 mb-1">No contacts yet</h3>
              <p className="text-sm text-slate-400 max-w-xs">Upload a CSV or use the demo data to see bulk email generation in action.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CsvPage;
