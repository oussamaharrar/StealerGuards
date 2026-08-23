import React, { useState, useEffect } from 'react';
import { Terminal, ShieldAlert, Play, Pause, Filter, ShieldCheck, Copy, Check } from 'lucide-react';
import { LIVE_THREAT_FEED_STREAM } from '../data/mockCyberData';
import { ThreatFeedItem, StealerStrain } from '../types';

export const LiveThreatFeedTerminal: React.FC = () => {
  const [feed, setFeed] = useState<ThreatFeedItem[]>(LIVE_THREAT_FEED_STREAM);
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [selectedStrain, setSelectedStrain] = useState<string>('all');
  const [selectedLog, setSelectedLog] = useState<ThreatFeedItem | null>(LIVE_THREAT_FEED_STREAM[0]);
  const [activeTab, setActiveTab] = useState<'stream' | 'tokens' | 'sources'>('stream');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Simulated live feed additions
  useEffect(() => {
    if (!isStreaming) return;

    const interval = setInterval(() => {
      const randomHosts = ['CORP-WS-884', 'EXEC-MBP-2024', 'DEV-SRV-901', 'FIN-LAPTOP-X9', 'LEGAL-DESK-42'];
      const randomDomains = ['globalcloud-bank.com', 'apex-energy.net', 'solaris-health.org', 'strata-defense.io', 'hyperion-logistics.com'];
      const randomStrains: StealerStrain[] = ['LummaC2', 'Vidar', 'Stealc', 'RedLine', 'Meduza'];
      const randomCookieTypes = [
        ['_Secure-next-auth.session-token', 'okta_session_id', 'AWS_SSO_BEARER'],
        ['azure_entra_id_token', 'slack_auth_d', 'github_session'],
        ['google_sso_session', 'jira_crowd_token'],
        ['workday_sso_token', 'salesforce_sid']
      ];
      const locations = [
        { city: 'Frankfurt', country: 'Germany', code: 'DE' },
        { city: 'Dallas', country: 'USA', code: 'US' },
        { city: 'London', country: 'United Kingdom', code: 'GB' },
        { city: 'Tokyo', country: 'Japan', code: 'JP' },
        { city: 'Amsterdam', country: 'Netherlands', code: 'NL' }
      ];

      const chosenStrain = randomStrains[Math.floor(Math.random() * randomStrains.length)];
      const chosenLoc = locations[Math.floor(Math.random() * locations.length)];
      const chosenDomain = randomDomains[Math.floor(Math.random() * randomDomains.length)];
      const chosenCookies = randomCookieTypes[Math.floor(Math.random() * randomCookieTypes.length)];

      const newItem: ThreatFeedItem = {
        id: `TID-${Math.floor(10000 + Math.random() * 90000)}`,
        timestamp: 'Just now',
        source: `Telegram: @DarkLogs_VIP_Drop_${Math.floor(Math.random() * 80 + 10)}`,
        sourceType: 'telegram',
        strain: chosenStrain,
        infectedHost: `${randomHosts[Math.floor(Math.random() * randomHosts.length)]} (Win11)`,
        ipLocation: `${chosenLoc.city}, ${chosenLoc.country}`,
        countryCode: chosenLoc.code,
        domainTarget: chosenDomain,
        victimEmail: `admin@${chosenDomain}`,
        maskedPassword: `${chosenStrain.slice(0, 3)}************!`,
        sessionTokensFound: chosenCookies.length + 1,
        cookieTypes: chosenCookies,
        severity: 'critical',
        actionTaken: Math.random() > 0.4 ? 'Session Invalidated' : 'Token Revocation Queued'
      };

      setFeed(prev => [newItem, ...prev.slice(0, 18)]);
    }, 4500);

    return () => clearInterval(interval);
  }, [isStreaming]);

  const filteredFeed = feed.filter(item => {
    if (selectedStrain === 'all') return true;
    return item.strain.toLowerCase() === selectedStrain.toLowerCase();
  });

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="w-full rounded-xl bg-[#090e1a] border border-cyan-900/50 shadow-[0_0_40px_rgba(6,182,212,0.12)] overflow-hidden font-sans">
      {/* Terminal Top Window Bar */}
      <div className="bg-[#0b1222] border-b border-slate-800/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block border border-red-400/40"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block border border-amber-400/40"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block border border-emerald-400/40"></span>
          </div>
          <div className="h-4 w-px bg-slate-800 hidden sm:block"></div>
          <div className="flex items-center gap-2 text-xs font-mono font-medium text-slate-300">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>stealerguards://live-telemetry-engine [INGESTING]</span>
          </div>
        </div>

        {/* Tab Selectors & Stream Controls */}
        <div className="flex items-center gap-2 text-xs">
          <div className="bg-[#070b14] p-0.5 rounded-lg border border-slate-800 flex items-center">
            <button
              onClick={() => setActiveTab('stream')}
              className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors ${
                activeTab === 'stream' ? 'bg-cyan-950 text-cyan-300 font-semibold border border-cyan-700/50' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Live Feed
            </button>
            <button
              onClick={() => setActiveTab('tokens')}
              className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors ${
                activeTab === 'tokens' ? 'bg-cyan-950 text-cyan-300 font-semibold border border-cyan-700/50' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Session Tokens
            </button>
            <button
              onClick={() => setActiveTab('sources')}
              className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors ${
                activeTab === 'sources' ? 'bg-cyan-950 text-cyan-300 font-semibold border border-cyan-700/50' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Telegram Radar
            </button>
          </div>

          <button
            onClick={() => setIsStreaming(!isStreaming)}
            className={`p-1.5 rounded-md border flex items-center gap-1 font-mono text-[11px] ${
              isStreaming
                ? 'bg-emerald-950/60 border-emerald-700/40 text-emerald-400'
                : 'bg-amber-950/60 border-amber-700/40 text-amber-400'
            }`}
            title={isStreaming ? 'Pause Live Stream' : 'Resume Live Stream'}
          >
            {isStreaming ? (
              <>
                <Pause className="w-3 h-3" />
                <span className="hidden sm:inline">LIVE</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                <span className="hidden sm:inline">PAUSED</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter and strain selector bar */}
      <div className="bg-[#070c18] border-b border-slate-800/60 px-4 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-400 font-mono text-[11px]">
          <Filter className="w-3 h-3 text-cyan-500" />
          <span>Filter Strain:</span>
          {['all', 'LummaC2', 'Vidar', 'Stealc', 'RedLine'].map((strain) => (
            <button
              key={strain}
              onClick={() => setSelectedStrain(strain)}
              className={`px-2 py-0.5 rounded text-[11px] transition-colors ${
                selectedStrain === strain
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 bg-slate-900/60'
              }`}
            >
              {strain === 'all' ? 'All Strains' : strain}
            </button>
          ))}
        </div>

        <div className="text-[11px] font-mono text-slate-400 flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
          <span>Buffer: {filteredFeed.length} Events Ingested</span>
        </div>
      </div>

      {/* Main Terminal View Content */}
      {activeTab === 'stream' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px] max-h-[440px]">
          {/* Left / Main: Real-time scrolling feed list */}
          <div className="lg:col-span-7 overflow-y-auto divide-y divide-slate-800/60 p-2 space-y-1.5 scrollbar-thin">
            {filteredFeed.map((item) => {
              const isSelected = selectedLog?.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedLog(item)}
                  className={`p-2.5 rounded-lg border transition-all cursor-pointer text-left font-mono text-xs ${
                    isSelected
                      ? 'bg-cyan-950/40 border-cyan-500/60 shadow-[0_0_12px_rgba(6,182,212,0.15)]'
                      : 'bg-slate-900/40 hover:bg-slate-800/60 border-slate-800/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-cyan-400 font-bold px-1.5 py-0.5 bg-cyan-950/80 border border-cyan-800/60 rounded">
                        {item.strain}
                      </span>
                      <span className="text-[11px] text-slate-400 truncate max-w-[140px] sm:max-w-[200px]">
                        {item.domainTarget}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400">{item.timestamp}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-800/60">
                        {item.actionTaken}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-300 mt-1">
                    <div className="truncate">
                      <span className="text-slate-400">Victim:</span>{' '}
                      <span className="text-amber-300">{item.victimEmail}</span>
                    </div>
                    <div className="truncate text-slate-400">
                      <span>Pass:</span>{' '}
                      <span className="text-red-400 font-bold">{item.maskedPassword}</span>
                    </div>
                  </div>

                  <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-400">
                    <span className="text-slate-400">
                      {item.sessionTokensFound} active tokens found ({item.cookieTypes.slice(0, 2).join(', ')})
                    </span>
                    <span className="text-slate-400 font-mono">[{item.countryCode}] {item.ipLocation}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Selected Log Deep Payload Inspector */}
          <div className="lg:col-span-5 bg-[#060a14] border-t lg:border-t-0 lg:border-l border-slate-800/80 p-4 font-mono text-xs overflow-y-auto max-h-[440px]">
            {selectedLog ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-red-400" />
                    <span className="font-bold text-white text-xs">{selectedLog.id} PAYLOAD PARSE</span>
                  </div>
                  <button
                    onClick={() => handleCopy(JSON.stringify(selectedLog, null, 2), selectedLog.id)}
                    className="p-1 text-slate-400 hover:text-cyan-300 text-[10px] flex items-center gap-1 rounded bg-slate-900 border border-slate-800"
                  >
                    {copiedId === selectedLog.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId === selectedLog.id ? 'Copied' : 'JSON'}</span>
                  </button>
                </div>

                <div className="space-y-2 text-[11px]">
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider mb-1">Source Stream</span>
                    <span className="text-cyan-300 break-all">{selectedLog.source}</span>
                  </div>

                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider mb-1">Infected Host Fingerprint</span>
                    <div className="text-slate-200 font-semibold">{selectedLog.infectedHost}</div>
                    <div className="text-slate-400 text-[10px]">Location: {selectedLog.ipLocation}</div>
                  </div>

                  <div className="bg-slate-900/80 p-2 rounded border border-red-900/40 bg-red-950/10">
                    <span className="text-red-400 block text-[10px] uppercase tracking-wider mb-1">Exfiltrated Credentials</span>
                    <div className="text-white font-mono">{selectedLog.victimEmail}</div>
                    <div className="text-red-400 font-bold">{selectedLog.maskedPassword}</div>
                  </div>

                  <div className="bg-slate-900/80 p-2 rounded border border-cyan-900/40">
                    <span className="text-cyan-400 block text-[10px] uppercase tracking-wider mb-1.5 flex items-center justify-between">
                      <span>Live Session Cookies Extracted</span>
                      <span className="text-emerald-400 font-bold">{selectedLog.sessionTokensFound} ACTIVE</span>
                    </span>
                    <div className="space-y-1">
                      {selectedLog.cookieTypes.map((cookie, idx) => (
                        <div key={idx} className="flex items-center justify-between text-[10px] bg-slate-950 p-1.5 rounded border border-slate-800">
                          <span className="text-slate-300 truncate">{cookie}</span>
                          <span className="text-emerald-400 font-semibold px-1 py-0.2 bg-emerald-950/80 border border-emerald-800 rounded">
                            Intercepted
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-2.5 rounded bg-emerald-950/30 border border-emerald-800/60 text-[11px] text-emerald-300 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Post-Compromise Containment: StealerGuards dispatched automatic SSO token kill signal to tenant IdP.</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400">
                Select a log from the stream to inspect
              </div>
            )}
          </div>
        </div>
      )}

      {/* Session Tokens Tab */}
      {activeTab === 'tokens' && (
        <div className="p-4 space-y-3 font-mono text-xs">
          <div className="text-slate-300 text-xs font-sans mb-2">
            Infostealers bypass Multi-Factor Authentication (MFA) by stealing authenticated browser cookies directly from <code className="text-cyan-400 bg-slate-900 px-1 py-0.5 rounded">AppData\Local\Google\Chrome\User Data</code>. StealerGuards intercepts these tokens the second they are uploaded:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              {
                name: 'Okta / Azure Entra ID SSO Cookie',
                raw: 'okta_session_id=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMDk4Mzg4Mz... [INTERCEPTED]',
                risk: 'Critical: Enables direct cloud console access with zero password or 2FA prompt.',
                status: 'Auto-Revoked in 1.4s'
              },
              {
                name: 'AWS Cloud Console Bearer Cookie',
                raw: 'aws-user-token=AQICAHjcK..._GCP_IAM_SECRET_TEMP [INTERCEPTED]',
                risk: 'Critical: Allows unauthorized CLI and CloudWatch manipulation.',
                status: 'Auto-Revoked in 2.1s'
              },
              {
                name: 'GitHub Enterprise SAML Token',
                raw: 'gh_enterprise_sess=ghp_9843912984kjaSDKLJA9812984... [INTERCEPTED]',
                risk: 'High: Exposes proprietary code repositories and CI/CD secret variables.',
                status: 'Token Invalidated'
              },
              {
                name: 'Slack & Google Workspace Session',
                raw: 'd=xoxd-9182398129-9182938192-91823912-91283918... [INTERCEPTED]',
                risk: 'High: Internal message eavesdropping and spear-phishing pivot access.',
                status: 'Session Killed'
              }
            ].map((token, i) => (
              <div key={i} className="p-3 bg-[#060a14] rounded-lg border border-slate-800">
                <div className="flex items-center justify-between text-xs font-bold text-white mb-1">
                  <span>{token.name}</span>
                  <span className="text-emerald-400 text-[10px] bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800">
                    {token.status}
                  </span>
                </div>
                <div className="text-[10px] text-cyan-400 bg-slate-950 p-2 rounded border border-slate-800/80 truncate mb-2">
                  {token.raw}
                </div>
                <div className="text-[11px] text-slate-400 font-sans">{token.risk}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Telegram Sources Radar Tab */}
      {activeTab === 'sources' && (
        <div className="p-4 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between text-xs font-sans">
            <span className="text-slate-300">Monitored Ingestion Harvesters (Active: 1,420 Telegram VIP channels & 80+ Stealer Clouds)</span>
            <span className="text-cyan-400 text-xs font-mono">Status: ALL FEEDS OPERATIONAL</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
            {[
              { name: '@LummaPrivateCloud_Auto', type: 'LummaC2 v4.8 VIP', rate: '~140 logs/min', status: 'ONLINE' },
              { name: '@DarkLogs_VIP_Drops_HQ', type: 'Multi-Stealer Influx', rate: '~310 logs/min', status: 'ONLINE' },
              { name: '@RedLine_HQ_Dumps_Bot', type: 'RedLine Global', rate: '~95 logs/min', status: 'ONLINE' },
              { name: '@Vidar_DeadDrop_Archives', type: 'Vidar v5.2 Reseller', rate: '~65 logs/min', status: 'ONLINE' },
              { name: '@Stealc_Harvester_Drop', type: 'Stealc Browser DBs', rate: '~180 logs/min', status: 'ONLINE' },
              { name: 'DropBox-MegaLeak-Mirror-09', type: 'Dark Web Stealer Cloud', rate: '~450 logs/min', status: 'ONLINE' }
            ].map((src, i) => (
              <div key={i} className="p-2.5 bg-[#060a14] rounded border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="text-cyan-300 font-bold truncate">{src.name}</div>
                  <div className="text-slate-400 text-[10px]">{src.type}</div>
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800/80 pt-1">
                  <span>{src.rate}</span>
                  <span className="text-emerald-400 font-bold">● {src.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Terminal Footer Bar */}
      <div className="bg-[#0b1222] border-t border-slate-800/80 px-4 py-2 flex flex-wrap items-center justify-between text-[11px] text-slate-400 font-mono">
        <div className="flex items-center gap-3">
          <span className="text-emerald-400 font-semibold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            Zero-False-Positive Guarantee
          </span>
          <span className="hidden md:inline text-slate-600">|</span>
          <span className="hidden md:inline text-slate-400">All passwords hashed & salted before transmission</span>
        </div>
        <div className="text-slate-400">
          Latency: <span className="text-cyan-300">12ms</span> | Engine: <span className="text-slate-300">SG-Hunter v3.9</span>
        </div>
      </div>
    </div>
  );
};
