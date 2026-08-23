import React, { useState } from 'react';
import { X, Network, Search, ExternalLink, Globe, ArrowRight } from 'lucide-react';

interface SitemapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const SitemapModal: React.FC<SitemapModalProps> = ({
  isOpen,
  onClose,
  onNavigateSection
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'visual' | 'xml'>('visual');

  if (!isOpen) return null;

  const siteRoutes = [
    {
      title: 'StealerGuards Threat Command (Home)',
      url: 'https://stealerguards.com/',
      anchor: '',
      changefreq: 'daily',
      priority: '1.0',
      category: 'Primary Index',
      description: 'Core platform overview, threat statistics, and autonomous CTI containment telemetry.'
    },
    {
      title: 'Live Infostealer Threat Feed Terminal',
      url: 'https://stealerguards.com/#threat-feed',
      anchor: 'threat-feed',
      changefreq: 'realtime',
      priority: '0.95',
      category: 'Real-Time Telemetry',
      description: 'Real-time streaming drops from Telegram channels, Dark Web pastes, and active C2 dumps.'
    },
    {
      title: '3 Core Threat Intelligence Pivots',
      url: 'https://stealerguards.com/#core-services',
      anchor: 'core-services',
      changefreq: 'weekly',
      priority: '0.90',
      category: 'Solutions & CTI',
      description: 'Telegram log harvesters, VIP session cookie containment, and zero-log ephemeral processing.'
    },
    {
      title: 'Lifecycle & Invalidation Architecture',
      url: 'https://stealerguards.com/#how-it-works',
      anchor: 'how-it-works',
      changefreq: 'monthly',
      priority: '0.85',
      category: 'Technical Architecture',
      description: 'Continuous Access Evaluation (CAE) token revocation and automated IdP API webhooks.'
    },
    {
      title: 'Domain Exposure & Session Audit Checker',
      url: 'https://stealerguards.com/#exposure-checker',
      anchor: 'exposure-checker',
      changefreq: 'daily',
      priority: '0.95',
      category: 'Security Assessment',
      description: 'Instant corporate domain exposure audit against recent stealer logs and infected machines.'
    },
    {
      title: 'Infostealer Malware Radar Matrix',
      url: 'https://stealerguards.com/#malware-radar',
      anchor: 'malware-radar',
      changefreq: 'weekly',
      priority: '0.90',
      category: 'Malware Taxonomy',
      description: 'In-depth threat profiles for LummaC2, Vidar, RedLine, Stealc, and Meduza.'
    },
    {
      title: 'SecOps & IdP Automation Playbooks',
      url: 'https://stealerguards.com/#integrations',
      anchor: 'integrations',
      changefreq: 'monthly',
      priority: '0.85',
      category: 'Integrations & SOAR',
      description: 'Playbook simulators for Okta, Entra ID, Google Cloud Identity, and CrowdStrike Falcon.'
    },
    {
      title: 'Enterprise SLAs & Transparent Pricing',
      url: 'https://stealerguards.com/#pricing',
      anchor: 'pricing',
      changefreq: 'weekly',
      priority: '0.85',
      category: 'Commercial',
      description: 'Standard, Enterprise, and Sovereign Defense tiers with guaranteed response times.'
    },
    {
      title: 'Confidential Breach Reporting & Emergency Hotline',
      url: 'https://stealerguards.com/#contact-breach',
      anchor: 'contact-breach',
      changefreq: 'monthly',
      priority: '0.90',
      category: 'Incident Response',
      description: 'PGP-encrypted 24/7 incident command channel for immediate session invalidation.'
    }
  ];

  const filteredRoutes = siteRoutes.filter(
    (r) =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.url.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const rawXmlSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${siteRoutes
  .map(
    (r) => `  <url>
    <loc>${r.url}</loc>
    <lastmod>2026-08-23</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md font-sans">
      <div className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl bg-[#090e1a] border border-cyan-500/50 shadow-[0_0_50px_rgba(6,182,212,0.25)] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-[#0b1222] border-b border-slate-800 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Network className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-mono flex items-center gap-2">
                <span>Google Search Sitemap & Content Directory</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                  INDEXED (100%)
                </span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">
                Canonical Sitemap Protocol v0.9 | stealerguards.com/sitemap.xml
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="bg-[#070b14] border-b border-slate-800 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search index routes, malware tags, topics..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#03060c] border border-slate-800 text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <div className="flex rounded-lg bg-slate-900 border border-slate-800 p-0.5 text-xs font-mono">
              <button
                onClick={() => setViewMode('visual')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'visual' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Visual Index
              </button>
              <button
                onClick={() => setViewMode('xml')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'xml' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Raw XML
              </button>
            </div>

            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-cyan-400 hover:text-cyan-300 transition-colors"
              title="Open public /sitemap.xml"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          {viewMode === 'visual' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredRoutes.map((route, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-[#060a14] border border-slate-800 hover:border-cyan-500/50 transition-all space-y-2.5 flex flex-col justify-between group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-cyan-400 border border-cyan-900/50">
                        {route.category}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">
                        Priority: {route.priority}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {route.title}
                    </h4>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {route.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-900 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-400 truncate max-w-[200px]">
                      {route.url}
                    </span>

                    {route.anchor ? (
                      <button
                        onClick={() => {
                          onNavigateSection(route.anchor);
                          onClose();
                        }}
                        className="text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                      >
                        <span>Navigate</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                          onClose();
                        }}
                        className="text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                      >
                        <span>Top</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-[#03060c] border border-slate-800 p-4 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed max-h-[400px]">
              <pre>{rawXmlSitemap}</pre>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#0b1222] border-t border-slate-800 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>Googlebot & Bingbot Sitemap Directives Active</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer"
          >
            Close Sitemap
          </button>
        </div>
      </div>
    </div>
  );
};
