import React, { useState, useEffect } from 'react';
import { Shield, Radio, Flame, ArrowRight, Menu, X, Terminal, AlertTriangle, Bot, Network } from 'lucide-react';

interface NavbarProps {
  onOpenAuditModal: (presetDomain?: string) => void;
  onOpenEmergencyModal: () => void;
  onOpenSitemapModal: () => void;
  onOpenAiArchiveModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAuditModal,
  onOpenEmergencyModal,
  onOpenSitemapModal,
  onOpenAiArchiveModal
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#070b14]/90 backdrop-blur-md border-b border-cyan-950/60 shadow-lg shadow-black/40'
          : 'bg-[#070b14]/50 backdrop-blur-sm border-b border-slate-800/40'
      }`}
    >
      {/* Top micro-bar: Global Telemetry Status */}
      <div className="bg-[#0b1120] border-b border-cyan-950/40 px-4 py-1 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              TELEGRAM HARVESTER ACTIVE: 1,420+ CHANNELS SCANNED
            </span>
            <span className="hidden sm:inline-block text-slate-600">|</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-slate-400 font-mono text-[11px]">
              <Radio className="w-3 h-3 text-cyan-400 animate-pulse" />
              Ingestion Latency: &lt;3.2s
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-mono">
            <button
              onClick={onOpenAiArchiveModal}
              className="text-cyan-400 hover:text-cyan-300 hidden md:inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Bot className="w-3 h-3" />
              <span>AI Archive</span>
            </button>
            <span className="text-slate-600 hidden md:inline">|</span>
            <button
              onClick={onOpenSitemapModal}
              className="text-slate-400 hover:text-slate-200 hidden md:inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Network className="w-3 h-3 text-emerald-400" />
              <span>Sitemap</span>
            </button>
            <span className="text-slate-600 hidden md:inline">|</span>
            <button
              id="nav-emergency-hotline-top"
              onClick={onOpenEmergencyModal}
              className="text-red-400 hover:text-red-300 font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Flame className="w-3 h-3 text-red-500 animate-bounce" />
              Emergency Compromise Hotline
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-950 to-slate-900 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)] group-hover:border-cyan-400 transition-colors">
            <Shield className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#070b14]" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg tracking-tight text-white font-sans">
                Stealer<span className="text-cyan-400">Guards</span>
              </span>
              <span className="px-1.5 py-0.2 text-[9px] font-mono font-bold uppercase tracking-wider bg-cyan-950/80 text-cyan-400 border border-cyan-500/30 rounded">
                B2B CTI
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400 tracking-wider">
              POST-COMPROMISE DEFENSE
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
          <button
            onClick={() => scrollToSection('live-scanner')}
            className="hover:text-cyan-400 transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-500" />
            Live Intel Feed
          </button>
          <button
            onClick={() => scrollToSection('core-services')}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Core Services
          </button>
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            How It Works
          </button>
          <button
            onClick={() => scrollToSection('exposure-checker')}
            className="hover:text-cyan-400 transition-colors cursor-pointer relative"
          >
            Domain Audit Demo
            <span className="absolute -top-2.5 -right-3 px-1 py-0.2 text-[9px] bg-emerald-950 text-emerald-400 border border-emerald-500/40 rounded font-mono">
              TRY
            </span>
          </button>
          <button
            onClick={() => scrollToSection('malware-radar')}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Malware Radar
          </button>
          <button
            onClick={() => scrollToSection('pricing')}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Pricing & Retainers
          </button>
          <button
            onClick={() => scrollToSection('contact-breach')}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            id="nav-btn-emergency"
            onClick={onOpenEmergencyModal}
            className="px-3.5 py-2 text-xs font-semibold text-red-300 hover:text-white bg-red-950/40 hover:bg-red-900/50 border border-red-800/60 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
            Active Breach?
          </button>
          <button
            id="nav-btn-request-audit"
            onClick={() => onOpenAuditModal()}
            className="px-4 py-2 text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.35)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Request Domain Audit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => onOpenAuditModal()}
            className="px-3 py-1.5 text-xs font-bold text-slate-950 bg-cyan-400 rounded-md cursor-pointer"
          >
            Audit
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070b14] border-b border-cyan-950/60 px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-1 gap-2 pt-2 text-sm font-medium text-slate-300">
            <button
              onClick={() => scrollToSection('live-scanner')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-900 text-slate-200 flex items-center justify-between"
            >
              <span>Live Intel Feed</span>
              <Terminal className="w-4 h-4 text-cyan-400" />
            </button>
            <button
              onClick={() => scrollToSection('core-services')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-900 text-slate-200"
            >
              Core Services (The 3 Pivots)
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-900 text-slate-200"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('exposure-checker')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-900 text-cyan-400 font-semibold"
            >
              Interactive Domain Audit
            </button>
            <button
              onClick={() => scrollToSection('malware-radar')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-900 text-slate-200"
            >
              Malware Threat Radar
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-900 text-slate-200"
            >
              Pricing & SLAs
            </button>
            <button
              onClick={() => scrollToSection('contact-breach')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-900 text-slate-200"
            >
              Breach Reporting & Contact
            </button>
            <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAiArchiveModal();
                }}
                className="flex-1 py-2 px-3 rounded-md bg-slate-900 text-cyan-400 text-xs font-mono flex items-center justify-center gap-1.5"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>AI Vault</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSitemapModal();
                }}
                className="flex-1 py-2 px-3 rounded-md bg-slate-900 text-slate-300 text-xs font-mono flex items-center justify-center gap-1.5"
              >
                <Network className="w-3.5 h-3.5 text-emerald-400" />
                <span>Sitemap</span>
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEmergencyModal();
              }}
              className="w-full py-2.5 px-4 text-xs font-semibold text-red-300 bg-red-950/40 border border-red-800 rounded-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4 text-red-400" />
              Emergency Active Breach Hotline
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuditModal();
              }}
              className="w-full py-2.5 px-4 text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 rounded-lg flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.4)] cursor-pointer"
            >
              <span>Request Domain Exposure Audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

