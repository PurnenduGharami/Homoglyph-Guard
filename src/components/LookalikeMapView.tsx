import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  HOMOGLYPH_CATALOG,
  HomoglyphEntry,
  ScriptFamily,
} from '../utils/homoglyph';

interface LookalikeMapViewProps {
  onTestEntryInScanner: (entry: HomoglyphEntry) => void;
}

type ScriptFilter = 'All' | ScriptFamily;

export const LookalikeMapView: React.FC<LookalikeMapViewProps> = ({
  onTestEntryInScanner,
}) => {
  const [query, setQuery] = useState('');
  const [scriptFilter, setScriptFilter] = useState<ScriptFilter>('All');

  const counts = useMemo(() => {
    return {
      All: HOMOGLYPH_CATALOG.length,
      Cyrillic: HOMOGLYPH_CATALOG.filter((e) => e.script === 'Cyrillic').length,
      Greek: HOMOGLYPH_CATALOG.filter((e) => e.script === 'Greek').length,
      Other: HOMOGLYPH_CATALOG.filter((e) => e.script === 'Other').length,
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOMOGLYPH_CATALOG.filter((entry) => {
      if (scriptFilter !== 'All' && entry.script !== scriptFilter) return false;
      if (!q) return true;
      return (
        entry.latin.toLowerCase().includes(q) ||
        entry.codePoint.toLowerCase().includes(q) ||
        entry.name.toLowerCase().includes(q) ||
        entry.script.toLowerCase().includes(q) ||
        entry.exampleSpoof.toLowerCase().includes(q)
      );
    });
  }, [query, scriptFilter]);

  const filters: ScriptFilter[] = ['All', 'Cyrillic', 'Greek', 'Other'];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Lookalike Character Map
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          All {HOMOGLYPH_CATALOG.length} confusable Unicode characters checked by{' '}
          <code className="font-mono text-xs text-slate-800">content.js</code>. Compare glyphs side
          by side or send any character directly into the live scanner.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1" role="group" aria-label="Filter by Unicode script">
          {filters.map((filter) => {
            const active = scriptFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setScriptFilter(filter)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {filter} ({counts[filter]})
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="lookalike-search" className="sr-only">
            Search lookalike characters
          </label>
          <input
            id="lookalike-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search letter, U+0430, or name..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
          />
        </div>
      </div>

      {/* Directory Table */}
      <section className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 text-xs text-slate-500 tabular-nums">
          <span>
            Showing {filtered.length} of {HOMOGLYPH_CATALOG.length} characters
          </span>
          <span>Fake Glyph vs True ASCII Latin</span>
        </div>

        {filtered.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <p className="text-sm font-medium text-slate-900">No matching characters</p>
            <p className="mt-1 text-xs text-slate-600">
              Try clearing your search query or switching back to All scripts.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setScriptFilter('All');
              }}
              className="mt-3 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                  <th className="py-2.5 pl-4 pr-3">Comparison</th>
                  <th className="py-2.5 px-3">Codepoint</th>
                  <th className="py-2.5 px-3">Script</th>
                  <th className="py-2.5 px-3">Unicode Name</th>
                  <th className="py-2.5 px-3">Example Spoof</th>
                  <th className="py-2.5 pl-3 pr-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filtered.map((entry) => (
                  <tr key={entry.codePoint} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2.5 pl-4 pr-3 whitespace-nowrap">
                      <div className="inline-flex items-center gap-2 font-mono">
                        <span
                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-red-200 bg-red-50 text-base font-semibold text-red-800"
                          title={`Confusable: ${entry.codePoint}`}
                        >
                          {entry.char}
                        </span>
                        <span className="text-slate-400" aria-hidden="true">
                          →
                        </span>
                        <span
                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-slate-50 text-base font-semibold text-slate-900"
                          title={`True Latin: ${entry.latin}`}
                        >
                          {entry.latin}
                        </span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-slate-700 tabular-nums whitespace-nowrap">
                      {entry.codePoint}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 whitespace-nowrap">
                      {entry.script}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">{entry.name}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-800 whitespace-nowrap">
                      {entry.exampleSpoof}
                    </td>
                    <td className="py-2.5 pl-3 pr-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onTestEntryInScanner(entry)}
                        aria-label={`Test ${entry.codePoint} in Scanner`}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 hover:border-slate-400 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        Test in Scanner
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
