import React from 'react';
import { Shield, ArrowRight, Terminal, Lock, Flame, CheckCircle2 } from 'lucide-react';
import { LiveThreatFeedTerminal } from './LiveThreatFeedTerminal';

interface HeroSectionProps {
  onOpenAuditModal: () => void;
  onOpenEmergencyModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenAuditModal, onOpenEmergencyModal }) => {
  const scrollToExposure = () => {
    const el = document.getElementById('exposure-checker');
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-28 pb-20 overflow-hidden bg-[#070b14] bg-grid-cyber">
      {/* Subtle Glow Overlays */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Tagline / Category Badge */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-wide shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span>B2B INFOSTEALER CTI & ZERO-DAY POST-COMPROMISE DEFENSE</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 text-xs font-mono">
            <Lock className="w-3 h-3 text-emerald-400" />
            <span>Targeting Lumma, Vidar, RedLine, Stealc & Meduza</span>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6 font-sans">
            Detect & Neutralize <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-200">Infostealer Leaks</span> Before They Breach Your Enterprise
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-sans">
            StealerGuards scans <strong>1,420+ Telegram channels</strong>, dark web dumps, and stealer clouds in real-time to locate stolen <strong>session cookies</strong>, corporate <strong>mail:pass leaks</strong>, and compromised endpoints before threat actors bypass your MFA.
          </p>

          {/* CTA Buttons Group */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="hero-cta-primary"
              onClick={onOpenAuditModal}
              className="w-full sm:w-auto px-7 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 rounded-xl shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] transition-all flex items-center justify-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5"
            >
              <Shield className="w-4 h-4 text-slate-950" />
              <span>Request Domain Exposure Audit</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </button>

            <button
              id="hero-cta-secondary"
              onClick={scrollToExposure}
              className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-slate-200 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>Explore Interactive Audit Demo</span>
            </button>

            <button
              id="hero-cta-emergency"
              onClick={onOpenEmergencyModal}
              className="w-full sm:w-auto px-4 py-3.5 text-xs font-semibold text-red-300 hover:text-red-200 bg-red-950/40 hover:bg-red-900/50 border border-red-800/60 rounded-xl transition-all flex items-center justify-center gap-1.5"
            >
              <Flame className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span>Active Breach? Call Hotline</span>
            </button>
          </div>

          {/* Quick Micro Value Props */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-sans">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Zero-Log Ingestion Guarantee
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              15-Min Automated Containment SLA
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              1-Click Okta & Entra ID Session Revocation
            </span>
          </div>
        </div>

        {/* Live Threat Feed Terminal Component in Hero Section */}
        <div id="live-scanner" className="mt-8 max-w-5xl mx-auto">
          <div className="text-center mb-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
              SIMULATED LIVE INGESTION STREAM (TELEGRAM & DARK WEB DROP PARSER)
            </span>
          </div>
          <LiveThreatFeedTerminal />
        </div>

        {/* Enterprise Threat Intel Metrics Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-[#0b1120]/80 border border-cyan-950/60 shadow-xl backdrop-blur-md">
          <div className="flex flex-col items-center text-center p-3">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono text-cyan-400">
              42.8M+
            </span>
            <span className="text-xs font-semibold text-slate-300 mt-1">Stealer Logs Ingested</span>
            <span className="text-[11px] text-slate-400 font-mono mt-0.5">Continuous Telegram & Dark Web Archive</span>
          </div>

          <div className="flex flex-col items-center text-center p-3 border-l border-slate-800/80">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono text-emerald-400">
              &lt; 3.2s
            </span>
            <span className="text-xs font-semibold text-slate-300 mt-1">Drop-to-Alert Latency</span>
            <span className="text-[11px] text-slate-400 font-mono mt-0.5">Real-time webhook dispatch</span>
          </div>

          <div className="flex flex-col items-center text-center p-3 border-t md:border-t-0 md:border-l border-slate-800/80">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono text-cyan-300">
              1,420+
            </span>
            <span className="text-xs font-semibold text-slate-300 mt-1">Private Telegram Drops</span>
            <span className="text-[11px] text-slate-400 font-mono mt-0.5">Exclusive VIP and Bot Harvesters</span>
          </div>

          <div className="flex flex-col items-center text-center p-3 border-t md:border-t-0 md:border-l border-slate-800/80">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono text-cyan-400">
              99.4%
            </span>
            <span className="text-xs font-semibold text-slate-300 mt-1">Session Invalidation Rate</span>
            <span className="text-[11px] text-slate-400 font-mono mt-0.5">Preempting MFA-Bypassing Cookies</span>
          </div>
        </div>

        {/* Industry Ecosystem Integration Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono">
          <span className="text-slate-400">NATIVE SECOPS INTEGRATIONS:</span>
          {['Okta Identity', 'Microsoft Entra ID', 'Google Workspace', 'CrowdStrike Falcon', 'SentinelOne', 'Splunk Cloud'].map((brand, i) => (
            <div key={i} className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900/60 border border-slate-800 text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
              <span>{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
