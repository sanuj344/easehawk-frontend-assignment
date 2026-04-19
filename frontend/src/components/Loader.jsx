import React from 'react';

export const SkeletonBlock = ({ className = '' }) => (
  <div className={`animate-pulse-slow bg-slate-200 rounded-lg ${className}`} />
);

const SkeletonCard = () => (
  <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4 animate-fade-in">
    {/* Header */}
    <div className="flex items-center justify-between">
      <SkeletonBlock className="h-5 w-28 rounded-full" />
      <SkeletonBlock className="h-5 w-16 rounded-full" />
    </div>
    {/* Subject lines */}
    <div className="space-y-2">
      <SkeletonBlock className="h-3.5 w-16" />
      <SkeletonBlock className="h-4 w-3/4" />
      <SkeletonBlock className="h-4 w-2/3" />
    </div>
    {/* Body lines */}
    <div className="space-y-2 pt-1">
      <SkeletonBlock className="h-3.5 w-12" />
      <SkeletonBlock className="h-3.5 w-full" />
      <SkeletonBlock className="h-3.5 w-full" />
      <SkeletonBlock className="h-3.5 w-5/6" />
      <SkeletonBlock className="h-3.5 w-full" />
      <SkeletonBlock className="h-3.5 w-2/3" />
    </div>
    {/* Buttons */}
    <div className="flex gap-2 pt-1">
      <SkeletonBlock className="h-8 w-28 rounded-lg" />
      <SkeletonBlock className="h-8 w-36 rounded-lg" />
    </div>
  </div>
);

export const EmailSkeletons = () => (
  <div className="space-y-4 animate-fade-in">
    <div className="flex items-center gap-2 mb-2">
      <div className="h-4 w-4 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
      <p className="text-sm text-slate-500">Generating your emails…</p>
    </div>
    {[0, 1, 2].map((i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default SkeletonCard;
