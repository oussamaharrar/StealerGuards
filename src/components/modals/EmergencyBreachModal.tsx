import React, { useState } from 'react';
import { X, Flame, Phone, ShieldAlert, AlertTriangle } from 'lucide-react';
import { CyberCaptcha } from '../CyberCaptcha';

interface EmergencyBreachModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyBreachModal: React.FC<EmergencyBreachModalProps> = ({ isOpen, onClose }) => {
  const [domain, setDomain] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [incidentContext, setIncidentContext] = useState('');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDispatched, setIsDispatched] = useState(false);

  if (!isOpen) return null;

  const handleEmergencySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCaptchaVerified) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsDispatched(true);
      setIsCaptchaVerified(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md font-sans">
      <div className="relative w-full max-w-xl rounded-2xl bg-[#090e1a] border border-red-500/70 shadow-[0_0_60px_rgba(239,68,68,0.35)] overflow-hidden">
        {/* Red Alert Header */}
        <div className="bg-gradient-to-r from-red-950 via-[#130909] to-red-950 border-b border-red-800/80 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-900/60 border border-red-500/50 flex items-center justify-center text-red-400">
              <Flame className="w-4 h-4 text-red-400 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2">
                <span>Active Breach & Token Containment Hotline</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-700">
                  15-MIN SLA
                </span>
              </h3>
              <span className="text-[10px] font-mono text-red-400">
                StealerGuards 24/7/365 Emergency Incident Command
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

        {/* Modal Body */}
        <div className="p-6">
          {isDispatched ? (
            <div className="text-center py-6 space-y-4 font-mono">
              <div className="w-14 h-14 rounded-full bg-red-950 border border-red-500/60 flex items-center justify-center mx-auto text-red-400 animate-pulse">
                <AlertTriangle className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold text-white font-sans">
                Emergency Priority 1 Dispatched
              </h4>
              <p className="text-xs text-slate-300 font-sans max-w-sm mx-auto leading-relaxed">
                Our Principal Incident Commander has been paged. You will receive an immediate encrypted call and Signal/SMS message at <strong className="text-red-400 font-mono">{phone}</strong> within 5–15 minutes.
              </p>

              {/* Immediate Lockdown Checklist */}
              <div className="p-4 rounded-xl bg-slate-900 border border-red-900/40 text-left font-mono text-xs space-y-2">
                <div className="text-red-400 font-bold uppercase text-[10px]">
                  Emergency Pre-Flight Containment Steps:
                </div>
                <div className="text-[11px] text-slate-300 space-y-1">
                  <div>1. Terminate all active sessions for targeted domain via Okta / Entra admin console.</div>
                  <div>2. Disconnect infected physical machine from corporate VPN subnet.</div>
                  <div>3. Invalidate AWS / Azure / GitHub STS temporary bearer credentials.</div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="px-6 py-2.5 text-xs font-bold text-slate-950 bg-red-400 hover:bg-red-300 rounded-lg transition-colors cursor-pointer"
              >
                Close Hotline Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleEmergencySubmit} className="space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-red-950/20 border border-red-900/50 flex items-start gap-2.5 text-slate-300 text-xs">
                <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>
                  For active incidents involving stolen VIP session cookies, C-suite credential dumps on Telegram, or ongoing lateral movement.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Compromised Corporate Domain <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    placeholder="e.g. company.com"
                    className="w-full px-3 py-2 rounded-lg bg-[#060a14] border border-red-900/60 text-white font-mono placeholder:text-slate-500 focus:outline-none focus:border-red-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Emergency Phone / Signal <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 019-2831"
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#060a14] border border-red-900/60 text-white placeholder:text-slate-500 focus:outline-none focus:border-red-400"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Primary Incident Contact Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ciso@company.com or soc-lead@company.com"
                  className="w-full px-3 py-2 rounded-lg bg-[#060a14] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-red-400 font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Nature of Compromise / Stealer Strain (If Known)
                </label>
                <textarea
                  rows={3}
                  value={incidentContext}
                  onChange={(e) => setIncidentContext(e.target.value)}
                  placeholder="e.g. Employee ran fake CAPTCHA / Lumma script. Okta session cookie seen in Telegram channel. AWS IAM token compromised..."
                  className="w-full p-3 rounded-lg bg-[#060a14] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-red-400 font-sans"
                />
              </div>

              {/* Direct Emergency Contact Details */}
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-400">Direct Hotline: +1 (800) 412-SG-CTI</span>
                <span className="text-cyan-400">Signal: @stealerguards.01</span>
              </div>

              {/* Red-themed Cyber CAPTCHA */}
              <CyberCaptcha
                isVerified={isCaptchaVerified}
                onVerify={setIsCaptchaVerified}
                theme="red"
                label="Emergency Operator Verification"
              />

              <button
                type="submit"
                disabled={isSubmitting || !isCaptchaVerified}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-xs text-white bg-red-600 hover:bg-red-500 shadow-[0_0_25px_rgba(239,68,68,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span>Triggering Incident Commander Page...</span>
                ) : (
                  <>
                    <Flame className="w-4 h-4 text-white" />
                    <span>Dispatch Priority 1 Containment Team</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
