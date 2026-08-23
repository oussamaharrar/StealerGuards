import React, { useState } from 'react';
import { Search, ShieldAlert, AlertTriangle, Key, Lock, ArrowRight, RefreshCw, Radio, FileText } from 'lucide-react';
import { PRESET_DOMAIN_REPORTS } from '../data/mockCyberData';
import { DomainExposureResult } from '../types';

interface InteractiveExposureCheckerProps {
  onOpenAuditModal: (domain?: string) => void;
  onOpenReportModal: (report: DomainExposureResult) => void;
}

export const InteractiveExposureChecker: React.FC<InteractiveExposureCheckerProps> = ({
  onOpenAuditModal,
  onOpenReportModal
}) => {
  const [domainInput, setDomainInput] = useState<string>('fintech-apex.io');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanStepText, setScanStepText] = useState<string>('');
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [currentReport, setCurrentReport] = useState<DomainExposureResult | null>(PRESET_DOMAIN_REPORTS['fintech-apex.io']);

  const handleScan = (targetDomain?: string) => {
    const domainToScan = (targetDomain || domainInput).trim().toLowerCase();
    if (!domainToScan) return;

    setIsScanning(true);
    setScanProgress(15);
    setScanStepText('Connecting to 1,420+ Telegram VIP channels & dark web archives...');

    setTimeout(() => {
      setScanProgress(45);
      setScanStepText(`Querying 42.8M logs for pattern *@${domainToScan}...`);
    }, 600);

    setTimeout(() => {
      setScanProgress(80);
      setScanStepText('Extracting session cookies and correlating infected endpoint hostnames...');
    }, 1200);

    setTimeout(() => {
      setScanProgress(100);
      setIsScanning(false);

      // Check if preset exists, otherwise generate dynamically computed realistic preview
      if (PRESET_DOMAIN_REPORTS[domainToScan]) {
        setCurrentReport(PRESET_DOMAIN_REPORTS[domainToScan]);
      } else {
        const generatedReport: DomainExposureResult = {
          domain: domainToScan,
          scanTimestamp: new Date().toISOString(),
          threatScore: Math.floor(65 + Math.random() * 25),
          riskLevel: 'CRITICAL',
          summary: `High exposure volume detected: Stealer logs contain active credentials and session tokens for @${domainToScan}.`,
          totalExposedCredentials: Math.floor(18 + Math.random() * 25),
          activeSessionCookiesCount: Math.floor(4 + Math.random() * 8),
          infectedEndpointsCount: Math.floor(5 + Math.random() * 10),
          stealerFamilyBreakdown: [
            { strain: 'LummaC2', percentage: 50, count: 12 },
            { strain: 'Vidar', percentage: 25, count: 6 },
            { strain: 'Stealc', percentage: 15, count: 4 },
            { strain: 'RedLine', percentage: 10, count: 2 }
          ],
          exposedDepartments: [
            { name: 'DevOps / Cloud SRE', exposedCount: 8, risk: 'critical' },
            { name: 'Executive / Finance', exposedCount: 4, risk: 'critical' },
            { name: 'Corporate Operations', exposedCount: 6, risk: 'high' }
          ],
          compromisedCredentialsSample: [
            {
              id: 'GEN-01',
              email: `admin@${domainToScan}`,
              maskedSecret: 'Sec************9!',
              source: 'Telegram @DarkLogs_VIP_Drops',
              dateDetected: '2 hours ago',
              stealer: 'LummaC2 v4.8',
              hostname: 'CORP-LAPTOP-01',
              hasActiveCookie: true,
              cookieType: 'Okta SSO / AWS Console',
              status: 'CRITICAL_ACTIVE'
            },
            {
              id: 'GEN-02',
              email: `devops@${domainToScan}`,
              maskedSecret: 'K8s************#',
              source: 'Stealer Cloud: DropBox-MegaLeak',
              dateDetected: 'Yesterday',
              stealer: 'Vidar v5.2',
              hostname: 'WS-DEV-NODE',
              hasActiveCookie: true,
              cookieType: 'GitHub Enterprise Token',
              status: 'CRITICAL_ACTIVE'
            },
            {
              id: 'GEN-03',
              email: `finance@${domainToScan}`,
              maskedSecret: 'Pay************$',
              source: 'Dark Web BreachForums Drop',
              dateDetected: '3 days ago',
              stealer: 'Stealc v2.0',
              hostname: 'DESKTOP-FIN-09',
              hasActiveCookie: false,
              cookieType: 'Workday Session (Revoked)',
              status: 'EXPIRED'
            }
          ],
          exposedServices: ['Okta Identity', 'Google Workspace', 'AWS Cloud IAM', 'GitHub Enterprise', 'Slack Enterprise'],
          suggestedActions: [
            `Initiate emergency session token invalidation for all active tokens under @${domainToScan}.`,
            'Deploy host containment scripts for flagged infected endpoint machines.',
            'Audit cloud audit logs for unauthorized access from foreign IP subnets.'
          ]
        };
        setCurrentReport(generatedReport);
      }
    }, 1800);
  };

  const handleSelectPreset = (preset: string) => {
    setDomainInput(preset);
    handleScan(preset);
  };

  return (
    <section id="exposure-checker" className="py-24 bg-[#090e1a] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Radio className="w-3.5 h-3.5" />
            <span>INTERACTIVE EXPOSURE RADAR DEMO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
            Enterprise Domain <span className="text-cyan-400">Exposure Audit</span>
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Check your corporate domain against our indexed database of over 42.8M infostealer logs harvested from Telegram and Dark Web drops.
          </p>
        </div>

        {/* Domain Search Card */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0b1222] border border-cyan-500/40 shadow-[0_0_35px_rgba(6,182,212,0.15)]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleScan();
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={domainInput}
                  onChange={(e) => setDomainInput(e.target.value)}
                  placeholder="Enter enterprise domain (e.g., company.com, bank.io)..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#060a14] border border-slate-700 text-white font-mono text-sm placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isScanning}
                className="px-6 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-50"
              >
                {isScanning ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                    <span>Scanning Logs...</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="w-4 h-4 text-slate-950" />
                    <span>Check Exposure</span>
                  </>
                )}
              </button>
            </form>

            {/* Presets Bar */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
              <span className="text-slate-500">Quick Test Domains:</span>
              {['fintech-apex.io', 'cloudscale-health.com', 'defensecyber-corp.com'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className={`px-2.5 py-1 rounded-md text-[11px] transition-colors ${
                    domainInput === preset
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-600/50 font-bold'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Scanner Animation State */}
        {isScanning && (
          <div className="max-w-4xl mx-auto p-8 rounded-2xl bg-[#0b1222] border border-cyan-500/60 shadow-2xl text-center space-y-4 my-8 font-mono">
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin"></div>
                <Radio className="w-6 h-6 text-cyan-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="text-white font-bold text-sm">{scanStepText}</div>
              <div className="text-xs text-slate-400 mt-1">Cross-referencing Lumma, Vidar, RedLine, and Stealc payload indices...</div>
            </div>
            <div className="max-w-md mx-auto h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div className="h-full bg-cyan-400 transition-all duration-300" style={{ width: `${scanProgress}%` }} />
            </div>
          </div>
        )}

        {/* Exposure Report Result Card */}
        {!isScanning && currentReport && (
          <div className="max-w-5xl mx-auto rounded-2xl bg-[#080d1a] border border-cyan-900/60 shadow-2xl overflow-hidden font-sans">
            {/* Report Header Bar */}
            <div className="bg-[#0b1222] border-b border-slate-800 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-ping"></div>
                  <h3 className="text-xl sm:text-2xl font-black text-white font-mono">
                    {currentReport.domain}
                  </h3>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-red-950 text-red-400 border border-red-800">
                    {currentReport.riskLevel} RISK LEVEL
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Report Generated: {new Date(currentReport.scanTimestamp).toUTCString()} | Source: StealerGuards CTI Cluster
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => onOpenReportModal(currentReport)}
                  className="px-3.5 py-2 text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Executive Report</span>
                </button>

                <button
                  onClick={() => onOpenAuditModal(currentReport.domain)}
                  className="px-4 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  <span>Remediate Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Summary & Metrics Grid */}
            <div className="p-6 space-y-6">
              {/* Executive Summary Callout */}
              <div className="p-4 rounded-xl bg-red-950/20 border border-red-900/50 flex items-start gap-3 text-sm text-slate-300">
                <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-red-400 block mb-0.5">Critical Post-Compromise Findings:</strong>
                  <span>{currentReport.summary}</span>
                </div>
              </div>

              {/* 4 Stat Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-[#0b1222] border border-slate-800 text-center">
                  <div className="text-xs font-mono text-slate-400 mb-1">Threat Score</div>
                  <div className="text-3xl font-black text-red-400 font-mono">
                    {currentReport.threatScore}<span className="text-xs text-slate-500">/100</span>
                  </div>
                  <div className="text-[10px] text-red-400/80 font-mono mt-1">Immediate Action Needed</div>
                </div>

                <div className="p-4 rounded-xl bg-[#0b1222] border border-slate-800 text-center">
                  <div className="text-xs font-mono text-slate-400 mb-1">Exposed Credentials</div>
                  <div className="text-3xl font-black text-amber-400 font-mono">
                    {currentReport.totalExposedCredentials}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono mt-1">mail:pass pairs found</div>
                </div>

                <div className="p-4 rounded-xl bg-[#0b1222] border border-cyan-900/60 text-center shadow-[0_0_20px_rgba(6,182,212,0.1)]">
                  <div className="text-xs font-mono text-cyan-400 mb-1 flex items-center justify-center gap-1">
                    <Key className="w-3.5 h-3.5" />
                    <span>Active Session Tokens</span>
                  </div>
                  <div className="text-3xl font-black text-cyan-300 font-mono">
                    {currentReport.activeSessionCookiesCount}
                  </div>
                  <div className="text-[10px] text-emerald-400 font-mono mt-1">MFA-Bypass Capable</div>
                </div>

                <div className="p-4 rounded-xl bg-[#0b1222] border border-slate-800 text-center">
                  <div className="text-xs font-mono text-slate-400 mb-1">Infected Endpoints</div>
                  <div className="text-3xl font-black text-white font-mono">
                    {currentReport.infectedEndpointsCount}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono mt-1">Host machines identified</div>
                </div>
              </div>

              {/* Malware Family Breakdown & Department Exposure */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Stealer Breakdown */}
                <div className="p-5 rounded-xl bg-[#0b1222] border border-slate-800">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 flex items-center justify-between">
                    <span>Identified Stealer Malware Families</span>
                    <span className="text-cyan-400">Total: {currentReport.totalExposedCredentials} Logs</span>
                  </h4>
                  <div className="space-y-3">
                    {currentReport.stealerFamilyBreakdown.map((item, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                          <span className="font-bold text-white">{item.strain}</span>
                          <span>{item.count} logs ({item.percentage}%)</span>
                        </div>
                        <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                          <div
                            className={`h-full ${
                              item.strain === 'LummaC2'
                                ? 'bg-cyan-400'
                                : item.strain === 'Vidar'
                                ? 'bg-indigo-400'
                                : item.strain === 'Stealc'
                                ? 'bg-amber-400'
                                : 'bg-red-400'
                            }`}
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Exposed Departments */}
                <div className="p-5 rounded-xl bg-[#0b1222] border border-slate-800">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4">
                    Compromised Internal Groups
                  </h4>
                  <div className="space-y-2.5">
                    {currentReport.exposedDepartments.map((dept, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs">
                        <span className="text-slate-200 font-medium">{dept.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-slate-400">{dept.exposedCount} users</span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                              dept.risk === 'critical'
                                ? 'bg-red-950 text-red-400 border border-red-800'
                                : dept.risk === 'high'
                                ? 'bg-amber-950 text-amber-400 border border-amber-800'
                                : 'bg-slate-900 text-slate-400'
                            }`}
                          >
                            {dept.risk}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sample Redacted Leaked Log Table */}
              <div className="rounded-xl bg-[#060a14] border border-slate-800 overflow-hidden">
                <div className="p-3.5 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Redacted Sample Credentials from Telegram Drops</span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    Showing 3 of {currentReport.totalExposedCredentials} Records
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs text-slate-300">
                    <thead className="bg-slate-950/80 text-[10px] text-slate-400 uppercase tracking-wider border-b border-slate-800">
                      <tr>
                        <th className="p-3">Compromised Email</th>
                        <th className="p-3">Secret (Masked)</th>
                        <th className="p-3">Stealer / Source</th>
                        <th className="p-3">Host Machine</th>
                        <th className="p-3">Active Token Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {currentReport.compromisedCredentialsSample.map((cred) => (
                        <tr key={cred.id} className="hover:bg-slate-900/40">
                          <td className="p-3 font-semibold text-cyan-300">{cred.email}</td>
                          <td className="p-3 text-red-400 font-bold">{cred.maskedSecret}</td>
                          <td className="p-3">
                            <span className="text-white block">{cred.stealer}</span>
                            <span className="text-[10px] text-slate-500">{cred.source}</span>
                          </td>
                          <td className="p-3 text-slate-400">{cred.hostname}</td>
                          <td className="p-3">
                            {cred.hasActiveCookie ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-red-950 text-red-400 border border-red-800">
                                <Key className="w-3 h-3" />
                                ACTIVE: {cred.cookieType}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] bg-slate-900 text-slate-400">
                                Expired / Password Only
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Action Banner */}
              <div className="p-5 rounded-xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-cyan-950/40 border border-cyan-500/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white font-sans">
                    Need full unredacted logs and automated session invalidation?
                  </h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Our SecOps team will deliver a comprehensive exposure dossier and connect direct IdP revocation.
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => onOpenAuditModal(currentReport.domain)}
                    className="px-5 py-2.5 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Request Full Domain Audit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
