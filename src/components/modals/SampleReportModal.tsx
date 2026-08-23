import React, { useState } from 'react';
import { X, FileText, Download, ShieldCheck, Check } from 'lucide-react';
import { DomainExposureResult } from '../../types';

interface SampleReportModalProps {
  report: DomainExposureResult | null;
  onClose: () => void;
  onOpenAuditModal: () => void;
}

export const SampleReportModal: React.FC<SampleReportModalProps> = ({
  report,
  onClose,
  onOpenAuditModal
}) => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!report) return null;

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md font-sans">
      <div className="relative w-full max-w-3xl max-h-[90vh] rounded-2xl bg-[#090e1a] border border-cyan-500/50 shadow-[0_0_50px_rgba(6,182,212,0.25)] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-[#0b1222] border-b border-slate-800 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-mono">
                Executive Threat Exposure Dossier Preview
              </h3>
              <span className="text-xs text-cyan-400 font-mono">
                Target: {report.domain} (CONFIDENTIAL CISO BRIEFING)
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

        {/* Report Preview Body (Simulated PDF layout) */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs">
          {/* Cover Header */}
          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                STEALERGUARDS CYBER THREAT INTELLIGENCE LAB
              </div>
              <h4 className="text-xl font-bold text-white font-sans mt-1">
                Infostealer Telemetry & Post-Compromise Audit
              </h4>
              <div className="text-slate-400 font-mono text-xs mt-1">
                Domain Asset: <span className="text-white font-bold">{report.domain}</span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-2xl font-black text-red-400 font-mono">
                SCORE: {report.threatScore}/100
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-red-950 text-red-400 border border-red-800 uppercase">
                {report.riskLevel} SEVERITY
              </span>
            </div>
          </div>

          {/* Key Risk Summary */}
          <div className="p-4 rounded-xl bg-red-950/20 border border-red-900/40 space-y-2">
            <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider block">
              1. CISO Executive Risk Assessment
            </span>
            <p className="text-slate-300 text-xs leading-relaxed">{report.summary}</p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-3 gap-3 text-center font-mono">
            <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-[10px] block">Exposed Credentials</span>
              <span className="text-xl font-bold text-amber-400">{report.totalExposedCredentials}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-lg border border-cyan-900/60">
              <span className="text-cyan-400 text-[10px] block">Active Session Cookies</span>
              <span className="text-xl font-bold text-cyan-300">{report.activeSessionCookiesCount}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-[10px] block">Infected Endpoints</span>
              <span className="text-xl font-bold text-white">{report.infectedEndpointsCount}</span>
            </div>
          </div>

          {/* Remediation Checklist */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2.5">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
              2. Recommended Immediate Actions (Prioritized)
            </span>
            <div className="space-y-2 text-slate-300">
              {report.suggestedActions.map((action, i) => (
                <div key={i} className="flex items-start gap-2 text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{action}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="bg-[#0b1222] border-t border-slate-800 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-[11px] font-mono text-slate-400">
            {downloadSuccess ? (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                Dossier Download Prepared (Encrypted ZIP)
              </span>
            ) : (
              <span>Full report includes unredacted mail:pass list & IOC bundle</span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              className="px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Download PDF Bundle</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenAuditModal();
              }}
              className="px-4 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer"
            >
              Request Full Live Audit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
