import React from 'react';
import Button from './Button';

const ErrorState = ({ message, onRetry }) => (
  <div className="animate-fade-in rounded-xl border border-red-200 bg-red-50 p-6 flex flex-col items-center text-center gap-4">
    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100">
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M12 3a9 9 0 110 18A9 9 0 0112 3z" />
      </svg>
    </div>
    <div>
      <h3 className="text-sm font-semibold text-red-700">Something went wrong</h3>
      <p className="text-xs text-red-500 mt-1 max-w-xs">{message}</p>
    </div>
    {onRetry && (
      <Button variant="danger" size="sm" onClick={onRetry}>
        Try Again
      </Button>
    )}
  </div>
);

export default ErrorState;
