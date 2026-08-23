import React, { useState } from 'react';
import { ShieldAlert, Send, CheckCircle2, AlertTriangle, Lock, Phone, Mail, Globe, User, Clock, Terminal } from 'lucide-react';
import { CyberCaptcha } from './CyberCaptcha';

interface BreachReportingSectionProps {
  onOpenEmergencyModal: () => void;
}

export const BreachReportingSection: React.FC<BreachReportingSectionProps> = ({ onOpenEmergencyModal }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    businessEmail: '',
    companyDomain: '',
    companySize: '50-250 employees',
    severity: 'Urgent Compromise',
    description: '',
    ndaRequested: true
  });

  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCaptchaVerified) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedTicket(`SG-INTAKE-${Math.floor(100000 + Math.random() * 900000)}`);
      setIsCaptchaVerified(false);
    }, 1200);
  };

  return (
    <section id="contact-breach" className="py-24 bg-[#090e1a] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Context & Guarantees */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>CONFIDENTIAL INCIDENT INTAKE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
                Report a Suspected Leak or <span className="text-cyan-400">Request CTI Audit</span>
              </h2>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed font-sans">
                Whether you’ve detected corporate credentials on Telegram or need proactive 24/7 post-compromise containment, our threat intelligence analysts respond within minutes.
              </p>
            </div>

            {/* Emergency Hotline Banner */}
            <div className="p-5 rounded-2xl bg-red-950/30 border border-red-800/70 shadow-lg space-y-3">
              <div className="flex items-center gap-2 text-red-400 font-bold text-sm font-sans">
                <AlertTriangle className="w-4 h-4 text-red-400 animate-pulse" />
                <span>Active Ransomware / SSO Token Compromise?</span>
              </div>
              <p className="text-xs text-slate-300 font-sans">
                If an executive account or admin cloud token is currently actively leaking on dark web drops, bypass standard forms:
              </p>
              <button
                type="button"
                onClick={onOpenEmergencyModal}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Open Emergency Breach Hotline Modal</span>
              </button>
            </div>

            {/* Security Guarantees */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <Lock className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Strict NDA & Zero-Log Protection:</strong> All domains and telemetry submitted are encrypted via PGP and never shared with third parties.
                </span>
              </div>
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>15-Minute Critical SLA:</strong> Urgent compromise alerts are triaged immediately by an active Cyber Threat Intelligence engineer.
                </span>
              </div>
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Direct SecOps Desk: <code className="text-cyan-300 font-mono">security@stealerguards.com</code>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Intake Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#0b1222] border border-cyan-950/80 p-6 sm:p-8 shadow-2xl">
              {submittedTicket ? (
                <div className="text-center py-8 space-y-4 font-mono">
                  <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-sans">
                    Incident Intake Logged Successfully
                  </h3>
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-xs text-slate-300 inline-block">
                    Ticket Reference: <span className="text-cyan-400 font-bold">{submittedTicket}</span>
                  </div>
                  <p className="text-xs text-slate-300 max-w-md mx-auto font-sans leading-relaxed">
                    Our Cyber Threat Intelligence team has commenced parsing Telegram logs and dark web channels for domain <strong className="text-white font-mono">{formData.companyDomain}</strong>. You will receive an encrypted audit dossier shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmittedTicket(null);
                      setFormData({
                        fullName: '',
                        businessEmail: '',
                        companyDomain: '',
                        companySize: '50-250 employees',
                        severity: 'Urgent Compromise',
                        description: '',
                        ndaRequested: true
                      });
                    }}
                    className="px-5 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-cyan-400" />
                      <span>Enterprise Security Intake Form</span>
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                      SECURE 256-BIT ENCRYPTION
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Elena Vance, CISO"
                          className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#060a14] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Work / Business Email <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={formData.businessEmail}
                          onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#060a14] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Company Domain(s) <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <Globe className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={formData.companyDomain}
                          onChange={(e) => setFormData({ ...formData, companyDomain: e.target.value })}
                          placeholder="company.com"
                          className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#060a14] border border-slate-700 text-white font-mono placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Organization Size
                      </label>
                      <select
                        value={formData.companySize}
                        onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg bg-[#060a14] border border-slate-700 text-white focus:outline-none focus:border-cyan-400 font-sans"
                      >
                        <option value="1-50 employees">1 - 50 employees</option>
                        <option value="50-250 employees">50 - 250 employees</option>
                        <option value="250-1000 employees">250 - 1,000 employees</option>
                        <option value="1000-5000+ employees">1,000 - 5,000+ employees</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Threat Severity Level <span className="text-red-400">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        {
                          id: 'Urgent Compromise',
                          label: '🚨 Urgent Compromise',
                          sub: 'Active leak / 15-min SLA'
                        },
                        {
                          id: 'Scheduled Audit',
                          label: '🔍 Scheduled Audit',
                          sub: 'Proactive domain report'
                        },
                        {
                          id: 'General Inquiry',
                          label: '💬 General CTI Inquiry',
                          sub: 'Custom pricing / MSSP'
                        }
                      ].map((sev) => (
                        <button
                          key={sev.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, severity: sev.id })}
                          className={`p-2.5 rounded-lg text-left border transition-all cursor-pointer ${
                            formData.severity === sev.id
                              ? 'bg-cyan-950 border-cyan-500 text-white font-semibold'
                              : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <div className="text-xs">{sev.label}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">{sev.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Incident Details or Monitored Subdomains (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Specify infected usernames, specific Telegram drop references, or IdP architecture (e.g. Okta, Azure AD)..."
                      className="w-full p-3 rounded-lg bg-[#060a14] border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="nda"
                      checked={formData.ndaRequested}
                      onChange={(e) => setFormData({ ...formData, ndaRequested: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-0"
                    />
                    <label htmlFor="nda" className="text-[11px] text-slate-300 cursor-pointer">
                      Send countersigned Enterprise Mutual NDA along with initial findings.
                    </label>
                  </div>

                  {/* Cyber Security Human Verification CAPTCHA */}
                  <CyberCaptcha
                    isVerified={isCaptchaVerified}
                    onVerify={setIsCaptchaVerified}
                    theme="cyan"
                    label="SecOps Human Verification"
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting || !isCaptchaVerified}
                    className="w-full py-3.5 px-4 rounded-xl font-bold text-xs text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span>Encrypting & Dispatching Ticket...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-slate-950" />
                        <span>Submit Confidential CTI Intake</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
