import React, { useState } from 'react';
import { Check, Shield, ArrowRight, Zap, Flame, ChevronDown } from 'lucide-react';
import { PRICING_PLANS } from '../data/mockCyberData';
import { PricingPlan } from '../types';

interface PricingSectionProps {
  onSelectPlan: (plan: PricingPlan) => void;
  onOpenAuditModal: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan, onOpenAuditModal }) => {
  const [isAnnual, setIsAnnual] = useState<boolean>(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: 'How does StealerGuards detect compromised session cookies before attackers use them?',
      a: 'Infostealer malware harvests cookies into SQLite dumps and uploads them to cybercrime Telegram channels or stealer cloud drops. StealerGuards operates 1,420+ automated harvesters that intercept and index these drops within 3.2 seconds, before the threat actors can parse or weaponize the session tokens.'
    },
    {
      q: 'Why are traditional password resets insufficient against modern infostealers?',
      a: 'Modern stealers like LummaC2 and Vidar bypass passwords and 2FA altogether by stealing pre-authenticated browser cookies (_Secure-next-auth.session-token, Okta sessions, AWS STS tokens). Resetting a password does not always terminate active session tokens. StealerGuards specifically triggers Continuous Access Evaluation (CAE) and IdP session invalidation.'
    },
    {
      q: 'What is your Zero-Log and Zero-Retention security policy?',
      a: 'We adhere to a strict Zero-Log policy. Passwords and credentials parsed from dark web logs are transformed into salted SHA-256 hashes in volatile memory. We never store plaintext employee passwords or raw session tokens on persistent storage disks.'
    },
    {
      q: 'How quickly can our team integrate with Okta or Microsoft Entra ID?',
      a: 'Setup takes under 5 minutes. You configure a read/revoke API token or OAuth webhook in your tenant portal, and StealerGuards will begin dispatching automated session revocation signals upon matching domain hits.'
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-[#070b14] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>TRANSPARENT ENTERPRISE PRICING & SLAS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
            Continuous Intelligence & <span className="text-cyan-400">Post-Compromise Containment</span>
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Scale threat detection across your corporate domains with guaranteed containment SLAs and zero-overhead IdP automation.
          </p>

          {/* Billing Switcher */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className={`text-xs font-semibold ${!isAnnual ? 'text-white' : 'text-slate-400'}`}>
              Monthly Billing
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-14 h-7 bg-slate-900 rounded-full p-1 border border-cyan-500/40 transition-colors cursor-pointer"
            >
              <div
                className={`w-5 h-5 bg-cyan-400 rounded-full shadow-md transform transition-transform ${
                  isAnnual ? 'translate-x-7' : 'translate-x-0'
                }`}
              />
            </button>
            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-semibold ${isAnnual ? 'text-white' : 'text-slate-400'}`}>
                Annual Contract
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                SAVE 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan) => {
            const price = isAnnual ? plan.priceAnnual : plan.priceMonthly;
            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-8 flex flex-col justify-between border transition-all ${
                  plan.isPopular
                    ? 'bg-[#0c1427] border-cyan-500/80 shadow-[0_0_35px_rgba(6,182,212,0.25)] ring-1 ring-cyan-500/40'
                    : 'bg-[#090e1a] border-slate-800 hover:border-slate-700'
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-300 text-slate-950 font-mono text-[11px] font-extrabold uppercase tracking-wider shadow-lg">
                    MOST POPULAR FOR ENTERPRISES
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-white font-sans">{plan.name}</h3>
                    {plan.id === 'plan-retainer' && (
                      <Flame className="w-5 h-5 text-red-500 animate-pulse" />
                    )}
                  </div>

                  <p className="text-xs text-slate-400 mb-6 font-sans min-h-[36px]">{plan.tagline}</p>

                  {/* Price */}
                  <div className="mb-6 pb-6 border-b border-slate-800">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-5xl font-black text-white font-mono">
                        ${price}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">/ month</span>
                    </div>
                    <div className="text-[11px] text-cyan-400 font-mono mt-1">
                      {isAnnual ? 'Billed annually ($' + price * 12 + '/yr)' : 'Billed monthly'}
                    </div>
                  </div>

                  {/* Key SLA & Domain Specs */}
                  <div className="space-y-2 mb-6 text-xs font-mono">
                    <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                      <span className="text-slate-400">Coverage:</span>
                      <span className="text-white font-semibold">{plan.domainsMonitored}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                      <span className="text-slate-400">Containment:</span>
                      <span className="text-emerald-400 font-semibold">{plan.containmentSla}</span>
                    </div>
                  </div>

                  {/* Feature List */}
                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-500 block">
                      Included Capabilities:
                    </span>
                    {plan.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Plan CTA */}
                <div className="mt-8 pt-6 border-t border-slate-800">
                  <button
                    onClick={() => onSelectPlan(plan)}
                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      plan.isPopular
                        ? 'bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                        : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enterprise Retainer Custom Callout */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#0b1222] border border-cyan-950/80 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-bold text-white font-sans">
                Need a Custom CISO Briefing or Multi-Tenant MSSP Licensing?
              </h3>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl font-sans">
              We offer bespoke contracts for Managed Security Service Providers (MSSPs), private cloud instances, and tailored incident response SLA retainers with under 5-minute escalation guarantees.
            </p>
          </div>

          <button
            onClick={onOpenAuditModal}
            className="px-6 py-3 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl shrink-0 transition-colors flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
          >
            <span>Speak with CTI Architect</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white font-sans">Frequently Asked Questions</h3>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Enterprise CTI & Infostealer Containment
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl bg-[#090e1a] border border-slate-800 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between text-sm font-semibold text-white hover:text-cyan-400 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-cyan-400' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="p-4 pt-0 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 font-sans">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
