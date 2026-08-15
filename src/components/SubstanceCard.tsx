import React from 'react';
import type { Substance } from '../lib/zod/psylog';

export function SubstanceCard({ substance }: { substance: Substance }) {
  return (
    <article className="card rounded-xl p-4 shadow-sm" aria-labelledby={`substance-${substance.id}`}>
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <h3 id={`substance-${substance.id}`} className="text-lg font-semibold">
            {substance.name ?? 'Unknown'}
          </h3>
          <p className="text-sm text-muted-foreground">
            {substance.aliases && substance.aliases.length > 0 ? substance.aliases.join(', ') : ''}
          </p>
          <div className="mt-2 text-xs text-muted-foreground">
            {substance.category ? <span className="badge">{substance.category}</span> : <span className="text-xs">No category</span>}
          </div>
        </div>
        <div className="w-16 h-16 bg-surface rounded-md flex items-center justify-center text-xs text-muted-foreground">
          {/* Placeholder for chemical structure or thumbnail. Rendered only if provided by API; otherwise neutral placeholder. */}
          { /* if the api supplies a structure thumbnail URL in substance.structure?.thumbnail, render it here */ }
          {/* Example: <img src={substance.structure?.thumbnail} alt="structure" /> */}
          Structure
        </div>
      </div>
    </article>
  );
}
