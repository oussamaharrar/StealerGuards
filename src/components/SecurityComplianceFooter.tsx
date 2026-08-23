import React from 'react';
import { Shield, Lock, Mail, Radio, AlertTriangle, Cookie, Bot, Network, FileCode, ExternalLink } from 'lucide-react';

interface SecurityComplianceFooterProps {
  onOpenAuditModal: () => void;
  onOpenEmergencyModal: () => void;
  onOpenCookieModal: () => void;
  onOpenSitemapModal: () => void;
  onOpenAiArchiveModal: () => void;
}

export const SecurityComplianceFooter: React.FC<SecurityComplianceFooterProps> = ({
  onOpenAuditModal,
  onOpenEmergencyModal,
  onOpenCookieModal,
  onOpenSitemapModal,
  onOpenAiArchiveModal
}) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#050810] border-t border-cyan-950/60 text-slate-400 text-xs font-sans">
      {/* Top Security & Compliance Assurance Bar */}
      <div className="border-b border-slate-800/80 bg-[#070b14]/90 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-900/40 border border-slate-800">
            <Lock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block text-xs">Zero-Log Retention Guarantee</span>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                Ingested stealer logs are processed entirely in ephemeral volatile RAM. Passwords and sensitive session tokens are never persisted in plaintext.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-900/40 border border-slate-800">
            <Shield className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block text-xs">Enterprise NDA & Confidentiality</span>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                All domain exposure checks, victim credential rosters, and forensic investigations are strictly protected under mutual NDA agreements.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-900/40 border border-slate-800">
            <Radio className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block text-xs">SOC 2 Type II & ISO 27001 Ready</span>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                Built to satisfy enterprise third-party risk management (TPRM), GDPR, CCPA, and Cyber Insurance post-breach mitigation controls.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1: Brand & CTI Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-950 to-slate-900 border border-cyan-500/50 flex items-center justify-center text-cyan-400">
                <Shield className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                Stealer<span className="text-cyan-400">Guards</span>
              </span>
              <span className="text-[9px] font-mono font-bold bg-cyan-950 text-cyan-400 px-1.5 py-0.5 rounded border border-cyan-800">
                StealerGuards.com
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Elite Cyber Threat Intelligence & Post-Compromise Containment platform specializing in Infostealer Malware Protection (Lumma, Vidar, RedLine, Stealc, Meduza).
            </p>

            <div className="pt-2 font-mono text-[11px] space-y-1 text-slate-400">
              <div>
                <span className="text-slate-400">PGP Key ID:</span>{' '}
                <span className="text-cyan-400 font-semibold">0x4F92B8E1901C</span>
              </div>
              <div className="text-[10px] text-slate-400 truncate">
                Fingerprint: 89FB 4321 00AA 78DE 1234 CTI9 STEALER
              </div>
            </div>

            {/* AI & Sitemap Quick Buttons */}
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                onClick={onOpenAiArchiveModal}
                className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-cyan-900/60 text-cyan-400 text-[10px] font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Bot className="w-3 h-3 text-cyan-400" />
                <span>AI / LLM Model Archive</span>
              </button>

              <button
                onClick={onOpenSitemapModal}
                className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Network className="w-3 h-3 text-emerald-400" />
                <span>Google Sitemap Index</span>
              </button>
            </div>
          </div>

          {/* Col 2: Core Solutions */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              CTI Solutions
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => scrollTo('core-services')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Telegram & Dark Web Harvester
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('core-services')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  VIP Session Cookie Invalidation
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('core-services')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Post-Compromise Containment
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('exposure-checker')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Domain Exposure Checker
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('malware-radar')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  LummaC2 & Vidar Threat Radar
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Search, AI & Indexing */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Search & AI Crawlers
            </div>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <button
                  onClick={onOpenSitemapModal}
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Network className="w-3 h-3 text-emerald-400" />
                  <span>Sitemap Directory (XML)</span>
                </button>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1 text-slate-400"
                >
                  <FileCode className="w-3 h-3 text-slate-500" />
                  <span>/sitemap.xml</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenAiArchiveModal}
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1 text-cyan-300 cursor-pointer"
                >
                  <Bot className="w-3 h-3 text-cyan-400" />
                  <span>AI / LLMs Archive</span>
                </button>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1 text-slate-400"
                >
                  <FileCode className="w-3 h-3 text-slate-500" />
                  <span>/llms.txt Context</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a
                  href="/robots.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1 text-slate-400"
                >
                  <FileCode className="w-3 h-3 text-slate-500" />
                  <span>/robots.txt Rules</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Incident Response & Privacy */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Emergency & Privacy
            </div>
            <div className="space-y-2.5">
              <button
                onClick={onOpenEmergencyModal}
                className="w-full py-2 px-3 rounded-lg bg-red-950/60 border border-red-800 text-red-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                <span>Active Breach Hotline</span>
              </button>

              <button
                onClick={onOpenAuditModal}
                className="w-full py-2 px-3 rounded-lg bg-cyan-950/60 border border-cyan-800 text-cyan-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span>Request Exposure Audit</span>
              </button>

              <div className="pt-2 text-xs space-y-2">
                <button
                  onClick={onOpenCookieModal}
                  className="text-slate-400 hover:text-cyan-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Cookie className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Cookie Privacy & Settings</span>
                </button>

                <a
                  href="mailto:security@stealerguards.com"
                  className="text-slate-300 hover:text-cyan-400 flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>security@stealerguards.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & System Telemetry Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-400">
          <div className="flex flex-wrap items-center gap-3">
            <span>© {new Date().getFullYear()} StealerGuards.com — All Rights Reserved.</span>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <button
              onClick={onOpenCookieModal}
              className="text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer underline"
            >
              Cookie Policy
            </button>
            <span className="text-slate-600">|</span>
            <button
              onClick={onOpenSitemapModal}
              className="text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer underline"
            >
              Search Sitemap
            </button>
            <span className="text-slate-600">|</span>
            <button
              onClick={onOpenAiArchiveModal}
              className="text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer underline"
            >
              AI / LLM Ingestion
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              HARVESTER CLUSTER: OPERATIONAL (1,420+ CHANNELS)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

