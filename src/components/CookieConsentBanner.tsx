import React, { useState, useEffect } from 'react';
import { Cookie, Settings, Check, X } from 'lucide-react';

interface CookieConsentBannerProps {
  onOpenSettings: () => void;
  onAcceptAll: () => void;
  onRejectNonEssential: () => void;
  hasConsented: boolean;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  onOpenSettings,
  onAcceptAll,
  onRejectNonEssential,
  hasConsented
}) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    if (!hasConsented) {
      const timer = setTimeout(() => setIsVisible(true), 800);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [hasConsented]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-6 lg:left-auto lg:right-6 lg:max-w-xl z-40 animate-in fade-in slide-in-from-bottom-5 duration-500 font-sans">
      <div className="p-5 rounded-2xl bg-[#090e1a]/95 border border-cyan-500/60 shadow-[0_0_40px_rgba(6,182,212,0.3)] backdrop-blur-xl space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
              <Cookie className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-mono flex items-center gap-2">
                <span>Session Defense & Cookie Privacy</span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                  GDPR / CCPA
                </span>
              </h4>
              <span className="text-[11px] text-slate-400 font-mono">
                Zero-Plaintext Storage Standard
              </span>
            </div>
          </div>

          <button
            onClick={onRejectNonEssential}
            className="p-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Dismiss & Keep Essential Only"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed font-sans">
          StealerGuards uses necessary security cookies to protect against session hijacking, authenticate CTI telemetry, and manage active breach containment. No plaintext credentials are ever stored.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <button
            type="button"
            onClick={onOpenSettings}
            className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer underline decoration-cyan-500/40"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Customize Preferences</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRejectNonEssential}
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={onAcceptAll}
              className="px-4 py-1.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-bold transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] flex items-center gap-1 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5 text-slate-950" />
              <span>Accept All</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
