import React, { useState } from 'react';
import { X, Shield, CheckCircle2, Lock, ArrowRight, Globe, Mail, User, Building } from 'lucide-react';
import { CyberCaptcha } from '../CyberCaptcha';

interface AuditRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetDomain?: string;
}

export const AuditRequestModal: React.FC<AuditRequestModalProps> = ({
  isOpen,
  onClose,
  presetDomain = ''
}) => {
  const [domain, setDomain] = useState(presetDomain || '');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [priority, setPriority] = useState('Standard 4-Hour Turnaround');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [referenceId, setReferenceId] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCaptchaVerified) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setIsCaptchaVerified(false);
      setReferenceId(`AUDIT-${Math.floor(10000 + Math.random() * 90000)}`);
    }, 1200);
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md font-sans">
      <div className="relative w-full max-w-xl rounded-2xl bg-[#090e1a] border border-cyan-500/50 shadow-[0_0_50px_rgba(6,182,212,0.25)] overflow-hidden">
        {/* Modal Top Bar */}
        <div className="bg-[#0b1222] border-b border-slate-800 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-sans">
                Request Domain Exposure Audit
              </h3>
              <span className="text-[10px] font-mono text-cyan-400">
                StealerGuards Threat Intelligence Lab
              </span>
            </div>
          </div>

          <button
            onClick={handleResetAndClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          {isSuccess ? (
            <div className="text-center py-6 space-y-4 font-mono">
              <div className="w-14 h-14 rounded-full bg-emerald-950 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold text-white font-sans">
                Audit Request Registered
              </h4>
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-xs text-slate-300">
                Audit Dossier Tracking ID: <span className="text-cyan-400 font-bold">{referenceId}</span>
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed max-w-sm mx-auto">
                Our automated crawler cluster is querying 42.8M stealer logs for domain <strong className="text-white font-mono">{domain || 'your domain'}</strong>. An encrypted briefing report will be delivered to <strong className="text-cyan-300 font-mono">{email}</strong>.
              </p>
              <button
                onClick={handleResetAndClose}
                className="px-6 py-2.5 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-800/40 text-[11px] text-slate-300 flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Our CTI engineers will compile an unredacted exposure report detailing compromised accounts, active session cookies, and infected machine hostnames under your domain.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Corporate Domain <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      placeholder="e.g. company.com"
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#060a14] border border-slate-700 text-white font-mono placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Work Email Address <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ciso@company.com"
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#060a14] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Full Name & Title
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Morgan, VP SecOps"
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#060a14] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Company Name
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Apex Global Corp"
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#060a14] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Audit Speed & Prioritization
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#060a14] border border-slate-700 text-white focus:outline-none focus:border-cyan-400 font-sans"
                >
                  <option value="Standard 4-Hour Turnaround">Standard 4-Hour Turnaround (Complimentary)</option>
                  <option value="Expedited 1-Hour CISO Briefing">Expedited 1-Hour CISO Briefing</option>
                  <option value="Active Breach Containment Priority">Active Breach Containment Priority (Under 15 Min)</option>
                </select>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-[10px] text-slate-400 font-mono">
                🔒 Guaranteed Zero-Log transmission. All deliverables encrypted via AES-256 / PGP.
              </div>

              {/* Cyber Security Human Verification CAPTCHA */}
              <CyberCaptcha
                isVerified={isCaptchaVerified}
                onVerify={setIsCaptchaVerified}
                theme="cyan"
                label="Audit Request Verification"
              />

              <button
                type="submit"
                disabled={isSubmitting || !isCaptchaVerified}
                className="w-full py-3 px-4 rounded-xl font-bold text-xs text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span>Querying Threat Database...</span>
                ) : (
                  <>
                    <Shield className="w-4 h-4 text-slate-950" />
                    <span>Generate Domain Exposure Audit</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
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
