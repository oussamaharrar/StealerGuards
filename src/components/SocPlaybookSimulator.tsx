import React, { useState } from 'react';
import { Check, ArrowRight, Zap, Cpu } from 'lucide-react';
import { SOC_INTEGRATIONS_LIST } from '../data/mockCyberData';
import { SocIntegration } from '../types';

interface SocPlaybookSimulatorProps {
  onOpenAuditModal: () => void;
}

export const SocPlaybookSimulator: React.FC<SocPlaybookSimulatorProps> = ({ onOpenAuditModal }) => {
  const [selectedIntegration, setSelectedIntegration] = useState<SocIntegration>(SOC_INTEGRATIONS_LIST[0]);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success'>('idle');

  const handleTestWebhook = () => {
    setTestStatus('testing');
    setTimeout(() => {
      setTestStatus('success');
      setTimeout(() => setTestStatus('idle'), 3000);
    }, 1200);
  };

  return (
    <section className="py-20 bg-[#090e1a] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>SECOPS AUTOMATION & IDP REVOCATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
            Seamlessly Integrates with Your <span className="text-cyan-400">Security Stack</span>
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Automate post-compromise containment without altering user workflows. Connect StealerGuards via native webhooks in less than 5 minutes.
          </p>
        </div>

        {/* Integration Grid & Interactive Sandbox */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left list */}
          <div className="lg:col-span-5 space-y-3">
            {SOC_INTEGRATIONS_LIST.map((item) => {
              const isSelected = selectedIntegration.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedIntegration(item)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#0c1427] border-cyan-500/80 shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                      : 'bg-[#0b1120] hover:bg-[#0c1427]/60 border-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm font-sans">{item.name}</span>
                      <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-slate-900 text-slate-400 border border-slate-800">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">{item.description}</p>
                  </div>

                  <span className="text-[10px] font-mono font-semibold px-2 py-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/80 shrink-0 ml-2">
                    {item.status}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Right Preview Sandbox */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-[#060a14] border border-cyan-950/80 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 block">Configured Connector</span>
                <h3 className="text-lg font-bold text-white font-sans mt-0.5">{selectedIntegration.name}</h3>
              </div>
              <button
                onClick={handleTestWebhook}
                disabled={testStatus === 'testing'}
                className="px-3.5 py-1.5 text-xs font-mono font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
              >
                {testStatus === 'testing' ? (
                  <span>Dispatching Test...</span>
                ) : testStatus === 'success' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-slate-950" />
                    <span>Webhook Verified</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5 text-slate-950" />
                    <span>Test Containment Webhook</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">{selectedIntegration.description}</p>

            {/* Simulated Webhook Payload */}
            <div className="rounded-xl bg-[#03060c] border border-slate-800 p-4 font-mono text-xs text-cyan-300 space-y-2">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center justify-between">
                <span>Webhook Payload: POST /v1/containment/revoke-session</span>
                <span className="text-emerald-400">200 OK</span>
              </div>
              <pre className="text-[11px] overflow-x-auto text-slate-300">
{`{
  "event": "STEALER_SESSION_INTERCEPTED",
  "threat_strain": "LummaC2_v4.8",
  "target_user": "cfo.office@enterprise-corp.com",
  "revocation_action": {
    "provider": "${selectedIntegration.name}",
    "kill_active_sessions": true,
    "force_fido2_mfa_reset": true,
    "isolate_infected_host": "DESKTOP-CFO-W11"
  },
  "containment_timestamp": "${new Date().toISOString()}"
}`}
              </pre>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-300">Ready to automate your post-compromise playbook?</span>
              <button
                onClick={onOpenAuditModal}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1"
              >
                <span>Request API Access</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
