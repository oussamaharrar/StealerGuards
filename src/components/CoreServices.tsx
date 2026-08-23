import React, { useState } from 'react';
import { Shield, Radio, Flame, CheckCircle, ArrowRight, Cpu, Layers } from 'lucide-react';

interface CoreServicesProps {
  onOpenAuditModal: () => void;
  onOpenEmergencyModal?: () => void;
}

export const CoreServices: React.FC<CoreServicesProps> = ({ onOpenAuditModal }) => {
  const [activePivot, setActivePivot] = useState<number>(0);

  const services = [
    {
      id: 'pivot-1',
      title: 'B2B Dark Web & Telegram Monitoring',
      subtitle: '24/7 scanning of Lumma, Vidar, RedLine, and Stealc logs for @yourcompany.com',
      badge: 'CONTINUOUS CTI HARVESTING',
      accentColor: 'cyan',
      icon: Radio,
      description: 'Infostealer malware dumps over 500,000 corporate credentials daily across underground Telegram channels and cybercrime forums. StealerGuards ingests and indexes these logs within 3.2 seconds of publication.',
      capabilities: [
        'Proprietary bot network crawling 1,420+ private and VIP Telegram stealer channels',
        'Direct integration with Dark Web paste bins, RussianMarket, Genesis, and Genesis alternatives',
        'Automated regex parsing for corporate email domains, VPN IPs, and internal server hostnames',
        'Zero-noise filtering with machine learning deduplication and hash correlation'
      ],
      technicalDetail: {
        architecture: 'Decentralized Crawler Cluster -> Elasticsearch Vector Index -> Real-time RegEx Rule Engine',
        payloadExtracted: 'Raw ZIP stealer archive -> /User Data/Default/Network/Cookies + passwords.txt + System_Info.txt',
        sla: '<3.2 seconds ingestion-to-alert dispatch'
      }
    },
    {
      id: 'pivot-2',
      title: 'Executive & High-Target Identity Hardening',
      subtitle: 'VIP session cookie isolation, hardware MFA deployment, and infected endpoint cleanup',
      badge: 'VIP IDENTITY DEFENSE',
      accentColor: 'emerald',
      icon: Shield,
      description: 'Threat actors specifically hunt for C-suite executives, DevOps engineers, and cloud architects who have access to privileged infrastructure. We place high-value personas under continuous zero-day surveillance.',
      capabilities: [
        'Dedicated VIP Watchlist for CISO, CEO, CFO, SREs, and GitHub/AWS administrators',
        'Real-time alert when an executive session cookie (Okta, Azure, Google, Slack) appears in any drop',
        'Hardware MFA (FIDO2 / YubiKey) enforcement workflows for compromised individuals',
        'BYOD and personal home computer exposure audits to neutralize hybrid-work vulnerabilities'
      ],
      technicalDetail: {
        architecture: 'Continuous Target Roster -> High-Priority Pattern Matcher -> Executive Escalation Gateway',
        payloadExtracted: 'High-Privilege Session IDs + OAuth2 Refresh Tokens + Master Password hashes',
        sla: 'Instant SMS & PagerDuty escalation within 60 seconds'
      }
    },
    {
      id: 'pivot-3',
      title: 'Post-Compromise Containment & Incident Response',
      subtitle: 'Rapid session invalidation, persistence removal, and malware forensic audits',
      badge: 'AUTOMATED CONTAINMENT',
      accentColor: 'red',
      icon: Flame,
      description: 'Traditional security relies on password resets, which are completely useless against stolen session cookies. StealerGuards programmatically revokes active session tokens via IdP APIs before adversaries can log in.',
      capabilities: [
        '1-Click automated session token invalidation for Okta, Microsoft Entra ID, and Google Workspace',
        'Host-based EDR matching with CrowdStrike Falcon and SentinelOne for rapid network quarantine',
        'Digital forensics artifact extraction (scheduled tasks, run keys, browser profile persistence)',
        'Comprehensive post-incident compliance reports for Cyber Insurance, SOC 2, and GDPR disclosure'
      ],
      technicalDetail: {
        architecture: 'IdP Direct API Webhook -> EDR Sensor Command -> Automated Token Invalidator',
        payloadExtracted: 'Session Revocation Signal -> Endpoint Process Kill -> Registry Persistence Purge',
        sla: '15-minute automated containment guarantee'
      }
    }
  ];

  return (
    <section id="core-services" className="py-24 bg-[#090e1a] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>ARCHITECTED FOR MODERN B2B ENTERPRISES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
            The Three Pivots of <span className="text-cyan-400">Post-Compromise Defense</span>
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Infostealers bypass Firewalls, EDRs, and 2FA by exfiltrating pre-authenticated browser session cookies. Here is how StealerGuards halts the threat lifecycle.
          </p>
        </div>

        {/* 3 Interactive Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isSelected = activePivot === index;

            return (
              <div
                key={service.id}
                onClick={() => setActivePivot(index)}
                className={`relative rounded-2xl p-7 transition-all cursor-pointer flex flex-col justify-between border ${
                  isSelected
                    ? service.accentColor === 'cyan'
                      ? 'bg-[#0c1427] border-cyan-500/80 shadow-[0_0_30px_rgba(6,182,212,0.2)]'
                      : service.accentColor === 'emerald'
                      ? 'bg-[#0c1427] border-emerald-500/80 shadow-[0_0_30px_rgba(16,185,129,0.2)]'
                      : 'bg-[#0c1427] border-red-500/80 shadow-[0_0_30px_rgba(239,68,68,0.2)]'
                    : 'bg-[#0b1120]/60 hover:bg-[#0c1427]/80 border-slate-800/80'
                }`}
              >
                {/* Top Accent Stripe */}
                <div
                  className={`absolute top-0 left-6 right-6 h-[2px] rounded-full ${
                    service.accentColor === 'cyan'
                      ? 'bg-gradient-to-r from-transparent via-cyan-400 to-transparent'
                      : service.accentColor === 'emerald'
                      ? 'bg-gradient-to-r from-transparent via-emerald-400 to-transparent'
                      : 'bg-gradient-to-r from-transparent via-red-500 to-transparent'
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                        service.accentColor === 'cyan'
                          ? 'bg-cyan-950/80 border-cyan-500/40 text-cyan-400'
                          : service.accentColor === 'emerald'
                          ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-400'
                          : 'bg-red-950/80 border-red-500/40 text-red-400'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
                        service.accentColor === 'cyan'
                          ? 'bg-cyan-950 text-cyan-300 border-cyan-800'
                          : service.accentColor === 'emerald'
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                          : 'bg-red-950 text-red-300 border-red-800'
                      }`}
                    >
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 font-sans">{service.title}</h3>
                  <p className="text-xs text-cyan-400 font-mono mb-4">{service.subtitle}</p>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6 font-sans">{service.description}</p>

                  <div className="space-y-2.5 pt-4 border-t border-slate-800/80">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1">
                      Key Capabilities:
                    </span>
                    {service.capabilities.map((cap, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            service.accentColor === 'cyan'
                              ? 'text-cyan-400'
                              : service.accentColor === 'emerald'
                              ? 'text-emerald-400'
                              : 'text-red-400'
                          }`}
                        />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Technical Spec Box */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 bg-slate-950/40 p-3 rounded-lg text-xs font-mono">
                  <div className="text-[11px] text-slate-400 mb-1">
                    <span className="text-white font-bold">SLA:</span> {service.technicalDetail.sla}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">
                    <span className="text-slate-400">Arch:</span> {service.technicalDetail.architecture}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Technical Architecture Spotlight */}
        <div className="mt-12 p-6 rounded-2xl bg-[#060a14] border border-cyan-950/80 shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold text-white font-sans">
                  The StealerGuards Threat Remediation Architecture
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-mono">
                From Telegram/Dark Web Drop to Automated IdP Session Invalidation in &lt;15 seconds
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenAuditModal}
                className="px-4 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors flex items-center gap-1.5"
              >
                <span>Request Exposure Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-3.5 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="text-[10px] text-cyan-400 font-bold uppercase mb-1">Phase 1: Ingestion</div>
              <div className="text-white font-semibold mb-1">Telegram & Stealer Harvester</div>
              <div className="text-[11px] text-slate-400 font-sans">
                Crawls 1,420+ VIP channels and unpacks Lumma/Vidar ZIP archives in isolated memory sandboxes.
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="text-[10px] text-amber-400 font-bold uppercase mb-1">Phase 2: Cookie Extraction</div>
              <div className="text-white font-semibold mb-1">SQLite & Token Parser</div>
              <div className="text-[11px] text-slate-400 font-sans">
                Extracts unexpired session cookies for Okta, AWS, Google, Azure AD, and GitHub with zero plaintext storage.
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="text-[10px] text-emerald-400 font-bold uppercase mb-1">Phase 3: IdP Integration</div>
              <div className="text-white font-semibold mb-1">Continuous Access Evaluation</div>
              <div className="text-[11px] text-slate-400 font-sans">
                Dispatches secure API webhook to your SSO to revoke all active tokens for the victim user account.
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="text-[10px] text-cyan-300 font-bold uppercase mb-1">Phase 4: Endpoint Defense</div>
              <div className="text-white font-semibold mb-1">EDR Correlation & Cleanup</div>
              <div className="text-[11px] text-slate-400 font-sans">
                Matches hostnames with CrowdStrike or SentinelOne to isolate infected physical machines.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
