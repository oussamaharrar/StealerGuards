import React, { useState } from 'react';
import { Zap, ArrowRight, CheckCircle2, Terminal, RefreshCw } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/mockCyberData';

interface HowItWorksProps {
  onOpenAuditModal: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onOpenAuditModal }) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [simState, setSimState] = useState<{
    status: 'idle' | 'ingesting' | 'parsing' | 'remediated';
    progress: number;
    logText: string;
  }>({
    status: 'idle',
    progress: 0,
    logText: 'Ready to simulate threat pipeline...'
  });

  const runSimulation = () => {
    setSimState({ status: 'ingesting', progress: 25, logText: '[00:00:01] Ingesting LummaC2 v4.8 ZIP drop from Telegram @DarkLogs_VIP...' });
    setActiveStep(0);

    setTimeout(() => {
      setSimState({ status: 'parsing', progress: 65, logText: '[00:00:02] Target matched: @yourcompany.com. Extracted 4 active session cookies (Okta SSO, AWS Console)...' });
      setActiveStep(1);
    }, 1200);

    setTimeout(() => {
      setSimState({ status: 'remediated', progress: 100, logText: '[00:00:03] SUCCESS: Okta API called. Session token invalidated. CrowdStrike sensor matched for DESKTOP-49A.' });
      setActiveStep(2);
    }, 2500);
  };

  return (
    <section id="how-it-works" className="py-24 bg-[#070b14] relative border-t border-slate-800/80 bg-dots-cyber">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>3-STEP ENTERPRISE REMEDIATION LIFECYCLE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
            How StealerGuards Neutralizes Leaks <span className="text-cyan-400">in Seconds</span>
          </h2>
          <p className="mt-4 text-base text-slate-300">
            From dark web drop to automated IdP session revocation, our streamlined engine stops threat actors from turning stolen cookies into ransomware breaches.
          </p>
        </div>

        {/* 3 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const isCurrent = activeStep === index;
            return (
              <div
                key={step.stepNumber}
                onClick={() => setActiveStep(index)}
                className={`relative rounded-2xl p-7 transition-all cursor-pointer border flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-[#0c1427] border-cyan-500/80 shadow-[0_0_30px_rgba(6,182,212,0.2)]'
                    : 'bg-[#090e1a]/80 hover:bg-[#0c1427]/60 border-slate-800'
                }`}
              >
                {/* Step Number Watermark */}
                <div className="absolute top-4 right-5 text-4xl font-black font-mono text-slate-800/50 select-none">
                  {step.stepNumber}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-8 h-8 rounded-lg bg-cyan-950/80 border border-cyan-500/40 text-cyan-400 font-mono font-bold text-sm flex items-center justify-center">
                      {step.stepNumber}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-300">
                      {step.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 font-sans">{step.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6 font-sans">
                    {step.description}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-slate-800">
                    {step.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 text-[11px] font-mono text-cyan-400 flex items-center gap-1">
                  <span>{isCurrent ? '● Active Step View' : 'Click to inspect step'}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Pipeline Execution Simulator */}
        <div className="mt-12 p-6 rounded-2xl bg-[#0b1222] border border-cyan-900/60">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-white font-mono">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Simulate Automated Remediation Workflow</span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Watch how a live Telegram drop triggers instantaneous Okta token invalidation.
              </p>
            </div>

            <button
              onClick={runSimulation}
              className="px-4 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${simState.status !== 'idle' && simState.status !== 'remediated' ? 'animate-spin' : ''}`} />
              <span>Simulate Incident Pipeline</span>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1.5">
              <span>Execution Pipeline Status:</span>
              <span className="text-cyan-300 font-bold uppercase">{simState.status}</span>
            </div>
            <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${simState.progress || 10}%` }}
              />
            </div>
          </div>

          {/* Terminal Console Output */}
          <div className="mt-4 p-3.5 rounded-lg bg-[#060a14] border border-slate-800 font-mono text-xs text-slate-300 flex items-center justify-between gap-2">
            <span className="text-cyan-300">{simState.logText}</span>
            {simState.status === 'remediated' && (
              <span className="shrink-0 text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">
                MFA BYPASS BLOCKED
              </span>
            )}
          </div>
        </div>

        {/* Section Footer CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={onOpenAuditModal}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.35)] transition-all cursor-pointer"
          >
            <span>Request Your Free Domain Exposure Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
