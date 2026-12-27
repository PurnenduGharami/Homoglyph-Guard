import React, { useState } from 'react';
import {
  BookOpen,
  Code2,
  FolderArchive,
  Languages,
  Menu,
  ScanSearch,
  ShieldAlert,
  X,
} from 'lucide-react';
import { LiveScannerView } from './components/LiveScannerView';
import { ExtensionBundleView } from './components/ExtensionBundleView';
import { LookalikeMapView } from './components/LookalikeMapView';
import { InstallGuideView } from './components/InstallGuideView';
import {
  DynamicMessageInput,
  HOMOGLYPH_CATALOG,
  HomoglyphEntry,
  SCAN_PRESETS,
  SandboxLinkInput,
} from './utils/homoglyph';
import { TOTAL_EXTENSION_BYTES } from './utils/extensionSource';
import { downloadExtensionZip } from './utils/download';

type NavTab = 'scanner' | 'extension' | 'map' | 'install';

interface NavItem {
  id: NavTab;
  label: string;
  breadcrumb: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'scanner', label: 'Live Scanner', breadcrumb: 'Live Scanner', icon: ScanSearch },
  { id: 'extension', label: 'Extension Files', breadcrumb: 'Extension Files', icon: Code2 },
  { id: 'map', label: 'Lookalike Map', breadcrumb: 'Lookalike Map', icon: Languages },
  { id: 'install', label: 'Install Guide', breadcrumb: 'Install & Self-Test', icon: BookOpen },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('scanner');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const initialPreset = SCAN_PRESETS[0];
  const [activePresetId, setActivePresetId] = useState<string>(initialPreset.id);
  const [bodyText, setBodyText] = useState<string>(initialPreset.bodyText);
  const [links, setLinks] = useState<SandboxLinkInput[]>(initialPreset.links);
  const [dynamicMessages, setDynamicMessages] = useState<DynamicMessageInput[]>([]);

  const handleSelectPreset = (presetId: string) => {
    const preset = SCAN_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    setBodyText(preset.bodyText);
    setLinks(preset.links);
    setDynamicMessages([]);
  };

  const handleBodyTextChange = (value: string) => {
    setBodyText(value);
    setActivePresetId('custom');
  };

  const handleLinksChange = (nextLinks: SandboxLinkInput[]) => {
    setLinks(nextLinks);
    setActivePresetId('custom');
  };

  const handleTestEntryInScanner = (entry: HomoglyphEntry) => {
    setActivePresetId('custom');
    setBodyText(
      `Security check for ${entry.exampleSpoof} — the spoofed letter mimics ASCII "${entry.latin}" using ${entry.name} (${entry.codePoint}).`
    );
    setLinks([
      {
        id: `test-${entry.codePoint}`,
        label: 'Verify Account Portal',
        href: 'https://xn--80ak6aa92e.com/verify',
      },
    ]);
    setDynamicMessages([]);
    setActiveTab('scanner');
    setMobileMenuOpen(false);
  };

  const handleNavigate = (tab: NavTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const activeNav = NAV_ITEMS.find((item) => item.id === activeTab) ?? NAV_ITEMS[0];

  const renderSidebarNav = () => (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        <div className="flex h-14 items-center gap-2.5 border-b border-slate-200 px-5">
          <ShieldAlert className="h-5 w-5 text-red-700 shrink-0" aria-hidden="true" />
          <span className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap">
            Homoglyph Guard
          </span>
        </div>

        <nav aria-label="Workspace navigation" className="p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const selected = item.id === activeTab;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                aria-current={selected ? 'page' : undefined}
                className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                  selected
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden={true} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Quiet unboxed extension facts */}
      <div className="border-t border-slate-200 px-5 py-4 text-xs text-slate-500 space-y-1 tabular-nums">
        <div className="font-medium text-slate-700">Extension Specs</div>
        <div>
          2 source files + 3 icons · {(TOTAL_EXTENSION_BYTES / 1024).toFixed(1)} KB total
        </div>
        <div>
          {HOMOGLYPH_CATALOG.length} lookalikes · Punycode <code className="font-mono">xn--</code>
        </div>
        <div>Manifest V3 · 0 extra permissions</div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-60 lg:shrink-0 border-r border-slate-200 bg-white">
        <div className="sticky top-0 h-screen">{renderSidebarNav()}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/40 cursor-pointer"
          />
          <div className="relative z-10 w-64 max-w-[80vw] bg-white shadow-xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-3 rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {renderSidebarNav()}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar: Breadcrumb on Left, Single Primary CTA on Right */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden shrink-0 cursor-pointer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="font-medium text-slate-500 whitespace-nowrap hidden sm:inline">
                Homoglyph Guard
              </span>
              <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                /
              </span>
              <span className="font-semibold text-slate-900 truncate">
                {activeNav.breadcrumb}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={downloadExtensionZip}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <FolderArchive className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Download Extension (.zip)</span>
            <span className="sm:hidden">Download .zip</span>
          </button>
        </header>

        {/* Active View */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            {activeTab === 'scanner' && (
              <LiveScannerView
                bodyText={bodyText}
                onBodyTextChange={handleBodyTextChange}
                links={links}
                onLinksChange={handleLinksChange}
                dynamicMessages={dynamicMessages}
                onDynamicMessagesChange={setDynamicMessages}
                activePresetId={activePresetId}
                onSelectPreset={handleSelectPreset}
              />
            )}

            {activeTab === 'extension' && <ExtensionBundleView />}

            {activeTab === 'map' && (
              <LookalikeMapView onTestEntryInScanner={handleTestEntryInScanner} />
            )}

            {activeTab === 'install' && (
              <InstallGuideView onOpenExtensionFiles={() => setActiveTab('extension')} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
