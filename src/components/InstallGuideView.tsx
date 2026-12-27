import React, { useState } from 'react';
import { CheckCircle2, Copy, Check, FolderArchive, Eye } from 'lucide-react';
import { EXTENSION_FOLDER_NAME } from '../utils/extensionSource';
import { downloadExtensionZip } from '../utils/download';

interface InstallGuideViewProps {
  onOpenExtensionFiles: () => void;
}

export const InstallGuideView: React.FC<InstallGuideViewProps> = ({
  onOpenExtensionFiles,
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [previewHighlight, setPreviewHighlight] = useState(false);

  const handleCopyChromeUrl = async () => {
    try {
      await navigator.clipboard.writeText('chrome://extensions');
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = 'chrome://extensions';
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (copied) {
        setCopiedUrl(true);
        window.setTimeout(() => setCopiedUrl(false), 1800);
      }
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Install &amp; Live Page Test
        </h1>
        <p className="text-sm text-slate-600">
          Load the lightweight Manifest V3 extension locally in Chrome in under a minute, then
          refresh this page to verify live detection on Step 3.
        </p>
      </div>

      {/* Numbered Editorial Steps */}
      <ol className="space-y-6">
        <li className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <h2 className="text-base font-semibold text-slate-900">
                01. Create or download the <code className="font-mono text-sm">{EXTENSION_FOLDER_NAME}</code> folder
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Download the ready-to-unzip archive containing{' '}
                <code className="font-mono text-xs text-slate-800">manifest.json</code>,{' '}
                <code className="font-mono text-xs text-slate-800">content.js</code>, and{' '}
                <code className="font-mono text-xs text-slate-800">icons/</code> — or inspect and
                copy the source files from the Extension Files tab.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={downloadExtensionZip}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
              >
                <FolderArchive className="h-3.5 w-3.5" aria-hidden="true" />
                Download .zip
              </button>
              <button
                type="button"
                onClick={onOpenExtensionFiles}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
              >
                View Source Files
              </button>
            </div>
          </div>
        </li>

        <li className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
          <h2 className="text-base font-semibold text-slate-900">
            02. Load unpacked in Chrome
          </h2>
          <div className="space-y-2.5 text-sm text-slate-700">
            <div className="flex flex-wrap items-center gap-2">
              <span>1. Open</span>
              <code className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-900">
                chrome://extensions
              </code>
              <span>in a new Chrome tab.</span>
              <button
                type="button"
                onClick={handleCopyChromeUrl}
                className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 text-slate-500" aria-hidden="true" />
                    Copy URL
                  </>
                )}
              </button>
            </div>
            <p>
              2. Turn on <strong className="font-semibold text-slate-900">Developer mode</strong>{' '}
              using the toggle in the top-right corner.
            </p>
            <p>
              3. Click <strong className="font-semibold text-slate-900">Load unpacked</strong> and
              select your extracted{' '}
              <code className="font-mono text-xs text-slate-900">{EXTENSION_FOLDER_NAME}</code>{' '}
              folder.
            </p>
          </div>
        </li>

        <li className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-slate-900">
                03. Live Extension Self-Test
              </h2>
              <p className="text-sm text-slate-600">
                Refresh this page after installing. The strings below are real, unescaped triggers
                waiting in the DOM for the Chrome extension to catch.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPreviewHighlight((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              {previewHighlight ? 'Hide Local Preview' : 'Preview Expected Highlight'}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 border-t border-slate-100 pt-4">
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-slate-500">
                Test Target A · Mixed Cyrillic Lookalike
              </div>
              <p className="text-sm leading-relaxed text-slate-800">
                Lookalike domain:{' '}
                {previewHighlight ? (
                  <mark
                    className="hg-mark font-semibold"
                    title='Suspicious lookalike chars! Looks like: "paypal.com"'
                  >
                    p{'\u0430'}ypal.com
                  </mark>
                ) : (
                  <strong className="font-semibold text-slate-900">
                    p{'\u0430'}ypal.com
                  </strong>
                )}{' '}
                (the first <code className="font-mono text-xs">a</code> is Cyrillic{' '}
                <code className="font-mono text-xs">U+0430</code>).
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-medium text-slate-500">
                Test Target B · Punycode Link
              </div>
              <p className="text-sm leading-relaxed text-slate-800">
                Suspicious anchor:{' '}
                <a
                  href="https://xn--80ak6aa92e.com"
                  onClick={(e) => e.preventDefault()}
                  title={
                    previewHighlight
                      ? 'Warning: Punycode lookalike domain (xn--80ak6aa92e.com)'
                      : 'Punycode test link (navigation disabled in test box)'
                  }
                  className={
                    previewHighlight
                      ? 'hg-punycode-link font-medium underline'
                      : 'font-medium text-slate-900 underline underline-offset-2'
                  }
                >
                  apple.com (Punycode test link)
                </a>
              </p>
            </div>
          </div>

          {previewHighlight && (
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setPreviewHighlight(false)}
                title="Click to dismiss preview"
                className="rounded-lg bg-[#d32f2f] px-3.5 py-2 text-[13px] font-semibold text-white shadow-sm hover:bg-[#b71c1c] transition-colors cursor-pointer"
              >
                Warning: 2 suspicious lookalike item(s) found
              </button>
            </div>
          )}

          <div className="flex items-start gap-2 pt-2 text-xs text-slate-600">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              When Homoglyph Guard is active in Chrome, both targets above are outlined in red with
              hover tooltips and the dismissible warning banner appears in the bottom-right corner.
            </span>
          </div>
        </li>
      </ol>
    </div>
  );
};
