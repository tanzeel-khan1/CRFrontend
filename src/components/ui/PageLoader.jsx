import React from 'react';

export default function PageLoader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center" role="status" aria-live="polite">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-muted border-t-primary" />
      {label ? <p className="mt-3 text-sm text-muted-foreground">{label}</p> : null}
    </div>
  );
}
