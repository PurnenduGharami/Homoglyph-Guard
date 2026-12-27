import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2, FileJson } from 'lucide-react';
import {
  EXTENSION_FILES,
  EXTENSION_FOLDER_NAME,
  TOTAL_EXTENSION_BYTES,
} from '../utils/extensionSource';
import { downloadSingleFile } from '../utils/download';

export const ExtensionBundleView: React.FC = () => {
  const [activeFileId, setActiveFileId] = useState<'manifest' | 'content'>('manifest');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeFile =
    EXTENSION_FILES.find((f) => f.id === activeFileId) ?? EXTENSION_FILES[0];
  const lines = activeFile.content.trimEnd().split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedId(activeFile.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback copy for restricted contexts
      const textarea = document.createElement('textarea');
      textarea.value = activeFile.content;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(activeFile.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const handleDownloadFile = () => {
    const mime = activeFile.language === 'json' ? 'application/json' : 'text/javascript';
    downloadSingleFile(activeFile.filename, activeFile.content, mime);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Chrome Extension Bundle
        </h1>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
          <span>2 source files + 3 PNG icons inside <code className="font-mono text-slate-800">{EXTENSION_FOLDER_NAME}/</code></span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>{(TOTAL_EXTENSION_BYTES / 1024).toFixed(2)} KB total ({TOTAL_EXTENSION_BYTES.toLocaleString()} bytes)</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>Manifest V3</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>Zero extra permissions</span>
        </div>
        <p className="text-xs text-slate-500">
          Downloading the <code className="font-mono">.zip</code> archive (or loading the <code className="font-mono">extension/</code> directory from the repository) includes the <code className="font-mono">icons/</code> referenced by <code className="font-mono">manifest.json</code>.
        </p>
      </div>

      {/* File Architecture Overview */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {EXTENSION_FILES.map((file) => {
          const selected = file.id === activeFile.id;
          return (
            <button
              key={file.id}
              type="button"
              onClick={() => setActiveFileId(file.id)}
              className={`text-left rounded-lg border p-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                selected
                  ? 'border-slate-900 bg-white'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {file.language === 'json' ? (
                    <FileJson className="h-4 w-4 text-slate-700" aria-hidden="true" />
                  ) : (
                    <FileCode2 className="h-4 w-4 text-slate-700" aria-hidden="true" />
                  )}
                  <span className="font-mono text-sm font-semibold text-slate-900">
                    {file.filename}
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {file.byteSize.toLocaleString()} bytes
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{file.purpose}</p>
            </button>
          );
        })}
      </div>

      {/* Source Code Inspector */}
      <section className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
          <div className="flex items-center gap-1" role="tablist" aria-label="Extension source files">
            {EXTENSION_FILES.map((file) => {
              const selected = file.id === activeFile.id;
              return (
                <button
                  key={file.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveFileId(file.id)}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-white text-slate-900 shadow-xs border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {file.filename}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedId === activeFile.id ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  Copy File
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadFile}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              Save {activeFile.filename}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto bg-slate-950 text-slate-100">
          <pre className="py-4 text-xs leading-6 font-mono">
            <code>
              {lines.map((line, index) => (
                <div key={index} className="flex px-4 hover:bg-slate-900/70">
                  <span
                    aria-hidden="true"
                    className="mr-4 w-8 select-none text-right text-slate-500 tabular-nums shrink-0"
                  >
                    {index + 1}
                  </span>
                  <span className="whitespace-pre">{line}</span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </section>
    </div>
  );
};
