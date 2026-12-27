import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  MessageSquarePlus,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  DYNAMIC_INJECTION_SAMPLES,
  DynamicMessageInput,
  Finding,
  HOMOGLYPH_BY_CHAR,
  SCAN_PRESETS,
  SandboxLinkInput,
  scanDocument,
} from '../utils/homoglyph';

interface LiveScannerViewProps {
  bodyText: string;
  onBodyTextChange: (value: string) => void;
  links: SandboxLinkInput[];
  onLinksChange: (links: SandboxLinkInput[]) => void;
  dynamicMessages: DynamicMessageInput[];
  onDynamicMessagesChange: (messages: DynamicMessageInput[]) => void;
  activePresetId: string;
  onSelectPreset: (presetId: string) => void;
}

export const LiveScannerView: React.FC<LiveScannerViewProps> = ({
  bodyText,
  onBodyTextChange,
  links,
  onLinksChange,
  dynamicMessages,
  onDynamicMessagesChange,
  activePresetId,
  onSelectPreset,
}) => {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [selectedFindingId, setSelectedFindingId] = useState<string | null>(null);
  const [newLinkLabel, setNewLinkLabel] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [linkError, setLinkError] = useState<string | null>(null);

  const scanResult = useMemo(
    () => scanDocument(bodyText, links, dynamicMessages),
    [bodyText, links, dynamicMessages]
  );

  const selectedFinding: Finding | null = useMemo(() => {
    if (!selectedFindingId) return scanResult.findings[0] ?? null;
    return (
      scanResult.findings.find((f) => f.id === selectedFindingId) ??
      scanResult.findings[0] ??
      null
    );
  }, [scanResult.findings, selectedFindingId]);

  const handlePresetClick = (presetId: string) => {
    onSelectPreset(presetId);
    setBannerDismissed(false);
    setSelectedFindingId(null);
  };

  const handleSimulateDynamic = () => {
    const sample =
      DYNAMIC_INJECTION_SAMPLES[dynamicMessages.length % DYNAMIC_INJECTION_SAMPLES.length];
    const nextMsg: DynamicMessageInput = {
      id: `dyn-${Date.now()}-${dynamicMessages.length}`,
      sender: sample.sender,
      timestamp: 'Just now',
      text: sample.text,
    };
    onDynamicMessagesChange([...dynamicMessages, nextMsg]);
    setBannerDismissed(false);
  };

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newLinkLabel.trim();
    const href = newLinkUrl.trim();
    if (!label || !href) {
      setLinkError('Enter both link text and a URL.');
      return;
    }
    try {
      const normalized = /^https?:\/\//i.test(href) ? href : `https://${href}`;
      // Validate URL structure before adding
      new URL(normalized);
      onLinksChange([
        ...links,
        { id: `link-${Date.now()}`, label, href: normalized },
      ]);
      setNewLinkLabel('');
      setNewLinkUrl('');
      setLinkError(null);
      setBannerDismissed(false);
    } catch {
      setLinkError('Enter a valid URL (for example, https://xn--80ak6aa92e.com).');
    }
  };

  const handleRemoveLink = (id: string) => {
    onLinksChange(links.filter((l) => l.id !== id));
  };

  const handleResetSandbox = () => {
    onSelectPreset('paypal-phish');
    onDynamicMessagesChange([]);
    setBannerDismissed(false);
    setSelectedFindingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Intro & Scenario Presets */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Live Webpage Scanner
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Paste webpage text or links to preview how Homoglyph Guard flags mixed-script lookalikes
            and hidden Punycode domains in real time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSimulateDynamic}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <MessageSquarePlus className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            Simulate Dynamic Message
          </button>
          <button
            type="button"
            onClick={handleResetSandbox}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Preset Segmented Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Sample scenarios">
          {SCAN_PRESETS.map((preset) => {
            const active = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetClick(preset.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* Clean unboxed metadata summary */}
        <div
          className="flex items-center gap-2 text-xs text-slate-600 tabular-nums"
          data-testid="scan-summary-metrics"
        >
          {scanResult.totalCount > 0 ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-red-700">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {scanResult.totalCount} suspicious item{scanResult.totalCount === 1 ? '' : 's'} detected
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              0 threats detected
            </span>
          )}
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>{links.length} link{links.length === 1 ? '' : 's'} scanned</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>{dynamicMessages.length} dynamic event{dynamicMessages.length === 1 ? '' : 's'}</span>
        </div>
      </div>

      {/* Main 2-Column Split: Input Editor vs Live Extension Preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
        {/* Left: Input Editor */}
        <section className="flex flex-col rounded-lg border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
            <h2 className="text-sm font-semibold text-slate-900">Source Webpage Content</h2>
            <span className="text-xs text-slate-500">Editable text &amp; links</span>
          </div>

          <div className="flex flex-1 flex-col gap-5 p-4">
            <div className="space-y-1.5">
              <label
                htmlFor="scanner-body-input"
                className="block text-xs font-medium text-slate-700"
              >
                Visible Page Text
              </label>
              <textarea
                id="scanner-body-input"
                rows={5}
                value={bodyText}
                onChange={(e) => {
                  onBodyTextChange(e.target.value);
                  setBannerDismissed(false);
                }}
                placeholder="Paste email copy, chat messages, or domain names to inspect..."
                className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-medium text-slate-700">Clickable Links</h3>
                <span className="text-xs text-slate-500 tabular-nums">
                  Checks <code className="font-mono text-slate-700">xn--</code> Punycode hosts
                </span>
              </div>

              {links.length > 0 ? (
                <ul className="divide-y divide-slate-100 border border-slate-200 rounded-md">
                  {links.map((link) => (
                    <li
                      key={link.id}
                      className="flex items-center justify-between gap-3 px-3 py-2 text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-slate-900 truncate">{link.label}</div>
                        <div className="font-mono text-slate-500 truncate">{link.href}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveLink(link.id)}
                        aria-label={`Remove link ${link.label}`}
                        className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-red-700 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500">No links added. Add a URL below to test Punycode detection.</p>
              )}

              <form onSubmit={handleAddLink} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                <div className="sm:col-span-4">
                  <label htmlFor="new-link-label" className="sr-only">
                    Link label
                  </label>
                  <input
                    id="new-link-label"
                    type="text"
                    value={newLinkLabel}
                    onChange={(e) => setNewLinkLabel(e.target.value)}
                    placeholder="Link text"
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-6">
                  <label htmlFor="new-link-url" className="sr-only">
                    Link URL
                  </label>
                  <input
                    id="new-link-url"
                    type="text"
                    value={newLinkUrl}
                    onChange={(e) => setNewLinkUrl(e.target.value)}
                    placeholder="https://xn--80ak6aa92e.com"
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1 rounded-md bg-slate-900 px-3 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add
                  </button>
                </div>
              </form>
              {linkError && (
                <p className="text-xs text-red-700" role="alert">
                  {linkError}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Right: Simulated Webpage Viewport with Extension Active */}
        <section className="relative flex flex-col rounded-lg border border-slate-200 bg-white overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-2 min-w-0">
              <h2 className="text-sm font-semibold text-slate-900 whitespace-nowrap">
                Extension Live Preview
              </h2>
              <span className="text-xs text-slate-500 truncate hidden sm:inline">
                Hover or click red items to inspect
              </span>
            </div>
            {bannerDismissed && scanResult.totalCount > 0 && (
              <button
                type="button"
                onClick={() => setBannerDismissed(false)}
                className="text-xs font-medium text-red-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Show Alert Badge
              </button>
            )}
          </div>

          <div
            className="relative flex-1 p-5 pb-16 space-y-5 bg-white"
            data-testid="extension-preview-viewport"
          >
            {/* Rendered Webpage Body */}
            <div className="text-[15px] leading-7 text-slate-800 whitespace-pre-wrap break-words">
              {scanResult.bodySegments.length > 0 ? (
                scanResult.bodySegments.map((seg) =>
                  seg.suspicious ? (
                    <mark
                      key={seg.id}
                      data-hg-preview-mark="1"
                      title={`Suspicious lookalike chars! Looks like: "${seg.decoded}"`}
                      onClick={() => seg.findingId && setSelectedFindingId(seg.findingId)}
                      className={`hg-mark cursor-pointer transition-opacity ${
                        selectedFinding?.id === seg.findingId
                          ? 'ring-2 ring-red-600/40'
                          : 'hover:opacity-85'
                      }`}
                    >
                      {seg.text}
                    </mark>
                  ) : (
                    <React.Fragment key={seg.id}>{seg.text}</React.Fragment>
                  )
                )
              ) : (
                <span className="text-slate-400 italic">
                  Type or paste text on the left to preview live highlighting.
                </span>
              )}
            </div>

            {/* Rendered Links */}
            {scanResult.links.length > 0 && (
              <div className="space-y-2 border-t border-slate-100 pt-4">
                <div className="text-xs font-medium text-slate-500">Page Links</div>
                <div className="flex flex-wrap gap-3">
                  {scanResult.links.map((link) => (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        if (link.findingId) setSelectedFindingId(link.findingId);
                      }}
                      title={
                        link.isPunycode && link.hostname
                          ? `Warning: Punycode lookalike domain (${link.hostname})`
                          : link.href
                      }
                      className={`inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-2 ${
                        link.isPunycode
                          ? 'hg-punycode-link'
                          : 'text-slate-800 hover:text-slate-950'
                      }`}
                    >
                      <span>
                        {link.labelSegments.map((seg) =>
                          seg.suspicious ? (
                            <mark
                              key={seg.id}
                              className="hg-mark"
                              title={`Suspicious lookalike chars! Looks like: "${seg.decoded}"`}
                            >
                              {seg.text}
                            </mark>
                          ) : (
                            <React.Fragment key={seg.id}>{seg.text}</React.Fragment>
                          )
                        )}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Dynamic MutationObserver Feed */}
            {scanResult.dynamicMessages.length > 0 && (
              <div className="space-y-2.5 border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Dynamic Stream (Caught by MutationObserver)
                  </span>
                  <button
                    type="button"
                    onClick={() => onDynamicMessagesChange([])}
                    className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    Clear Stream
                  </button>
                </div>
                <div className="space-y-2">
                  {scanResult.dynamicMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800"
                    >
                      <div className="mb-1 flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">{msg.sender}</span>
                        <span aria-hidden="true">·</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      <p className="leading-relaxed">
                        {msg.segments.map((seg) =>
                          seg.suspicious ? (
                            <mark
                              key={seg.id}
                              data-hg-preview-mark="1"
                              title={`Suspicious lookalike chars! Looks like: "${seg.decoded}"`}
                              onClick={() => seg.findingId && setSelectedFindingId(seg.findingId)}
                              className="hg-mark cursor-pointer"
                            >
                              {seg.text}
                            </mark>
                          ) : (
                            <React.Fragment key={seg.id}>{seg.text}</React.Fragment>
                          )
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Exact Extension Alert Banner Simulation */}
            {scanResult.totalCount > 0 && !bannerDismissed && (
              <button
                type="button"
                onClick={() => setBannerDismissed(true)}
                data-testid="hg-simulated-banner"
                title="Click to dismiss"
                className="absolute bottom-4 right-4 rounded-lg bg-[#d32f2f] px-3.5 py-2.5 text-[13px] font-semibold text-white shadow-md hover:bg-[#b71c1c] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
              >
                Warning: {scanResult.totalCount} suspicious lookalike item(s) found
              </button>
            )}
          </div>
        </section>
      </div>

      {/* Forensic Breakdown Table + Character Inspector */}
      <section className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
          <h2 className="text-sm font-semibold text-slate-900">Forensic Breakdown</h2>
          <span className="text-xs text-slate-500 tabular-nums">
            {scanResult.findings.length} item{scanResult.findings.length === 1 ? '' : 's'}
          </span>
        </div>

        {scanResult.findings.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
            <CheckCircle2 className="h-7 w-7 text-emerald-600 mb-2" aria-hidden="true" />
            <p className="text-sm font-semibold text-slate-900">
              No lookalike characters or Punycode domains found
            </p>
            <p className="mt-1 text-xs text-slate-600 max-w-md">
              Homoglyph Guard stays silent on clean ASCII text and pure non-Latin languages. Try
              loading a phishing preset or injecting a dynamic message to test detection.
            </p>
            <button
              type="button"
              onClick={() => handlePresetClick('paypal-phish')}
              className="mt-4 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Load Account Phishing Sample
            </button>
          </div>
        ) : (
          <>
            {/* Selected Finding Character-by-Character Strip */}
            {selectedFinding && selectedFinding.kind === 'homoglyph' && (
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="text-xs text-slate-600">
                    Inspecting token{' '}
                    <span className="font-mono font-semibold text-red-700">
                      {selectedFinding.raw}
                    </span>{' '}
                    <span aria-hidden="true">→</span> pretending to be{' '}
                    <span className="font-mono font-semibold text-slate-900">
                      {selectedFinding.decoded}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">
                    Red tiles indicate non-Latin confusable characters
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[...selectedFinding.raw].map((ch, idx) => {
                    const fake = HOMOGLYPH_BY_CHAR[ch];
                    return (
                      <div
                        key={`${selectedFinding.id}-ch-${idx}`}
                        className={`flex flex-col items-center rounded border px-2 py-1 min-w-[46px] ${
                          fake
                            ? 'border-red-300 bg-red-50 text-red-800'
                            : 'border-slate-200 bg-white text-slate-800'
                        }`}
                      >
                        <span className="font-mono text-sm font-semibold">{ch}</span>
                        <span className="font-mono text-[10px] tabular-nums opacity-80">
                          {fake
                            ? fake.codePoint
                            : `U+${ch.codePointAt(0)?.toString(16).toUpperCase().padStart(4, '0')}`}
                        </span>
                        <span className="text-[10px] leading-tight">
                          {fake ? `${fake.script}` : 'Latin'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                    <th className="py-2.5 pl-4 pr-3 w-10">#</th>
                    <th className="py-2.5 px-3">Detected Item</th>
                    <th className="py-2.5 px-3">Looks Like / Target</th>
                    <th className="py-2.5 px-3">Rule</th>
                    <th className="py-2.5 pl-3 pr-4">Forensic Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {scanResult.findings.map((finding, index) => {
                    const isSelected = selectedFinding?.id === finding.id;
                    return (
                      <tr
                        key={finding.id}
                        onClick={() => setSelectedFindingId(finding.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-red-50/50' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="py-2.5 pl-4 pr-3 font-mono text-slate-500 tabular-nums">
                          {index + 1}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-medium text-red-700">
                          {finding.raw}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-medium text-slate-900">
                          {finding.decoded}
                        </td>
                        <td className="py-2.5 px-3 text-slate-700 whitespace-nowrap">
                          {finding.kind === 'punycode'
                            ? 'Punycode Domain'
                            : finding.source === 'dynamic'
                              ? 'Mixed-Script (Dynamic)'
                              : 'Mixed-Script Word'}
                        </td>
                        <td className="py-2.5 pl-3 pr-4 text-slate-600">
                          {finding.kind === 'punycode' ? (
                            <span className="font-mono">
                              Hostname contains xn-- ({finding.hostname})
                            </span>
                          ) : (
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                              {finding.chars.map((c, i) => (
                                <span key={`${finding.id}-c-${i}`} className="font-mono">
                                  &ldquo;{c.char}&rdquo; ({c.codePoint} {c.script} → {c.latin})
                                </span>
                              ))}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </div>
  );
};
