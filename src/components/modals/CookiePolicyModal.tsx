import React, { useState } from 'react';
import { X, Cookie, Check, Lock, ToggleLeft, ToggleRight } from 'lucide-react';

export interface CookiePreferences {
  strictlyNecessary: boolean; // Always true
  sessionDefense: boolean; // Continuous Access Evaluation telemetry
  threatAnalytics: boolean; // Dark web threat intelligence metrics
  functionalPrefs: boolean; // UI preferences, theme states
}

interface CookiePolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: CookiePreferences;
  onSavePreferences: (prefs: CookiePreferences) => void;
}

export const CookiePolicyModal: React.FC<CookiePolicyModalProps> = ({
  isOpen,
  onClose,
  preferences,
  onSavePreferences
}) => {
  const [localPrefs, setLocalPrefs] = useState<CookiePreferences>(preferences);

  if (!isOpen) return null;

  const handleSave = () => {
    onSavePreferences(localPrefs);
    onClose();
  };

  const handleAcceptAll = () => {
    const allEnabled: CookiePreferences = {
      strictlyNecessary: true,
      sessionDefense: true,
      threatAnalytics: true,
      functionalPrefs: true
    };
    onSavePreferences(allEnabled);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md font-sans">
      <div className="relative w-full max-w-2xl max-h-[90vh] rounded-2xl bg-[#090e1a] border border-cyan-500/50 shadow-[0_0_50px_rgba(6,182,212,0.25)] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-[#0b1222] border-b border-slate-800 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Cookie className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-mono">
                Cookie Privacy & Session Invalidation Policy
              </h3>
              <span className="text-xs text-cyan-400 font-mono">
                GDPR, CCPA & Enterprise Zero-Log Compliance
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

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs font-sans">
          {/* Overview Callout */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs font-mono">
              <Lock className="w-4 h-4" />
              <span>Zero-Plaintext & Ephemeral Token Storage</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              As a cybersecurity company fighting session cookie hijacking, StealerGuards enforces strict cryptographic standards. We never store personal data or unhashed tokens in persistent browser cookies.
            </p>
          </div>

          {/* Cookie Categories */}
          <div className="space-y-4">
            {/* 1. Strictly Necessary */}
            <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-sm">1. Strictly Necessary & SecOps Defense</span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                    REQUIRED
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Essential for basic site routing, CSRF defense, anti-bot CAPTCHA validation, and secure form submissions. Cannot be disabled.
                </p>
              </div>
              <div className="text-emerald-400 font-mono text-xs font-bold shrink-0 pt-1">
                Always Active
              </div>
            </div>

            {/* 2. Session Invalidation Telemetry */}
            <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-sm">2. Continuous Access Evaluation (CAE) Telemetry</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                    SESSION DEFENSE
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Allows real-time heartbeat verification with IdP connectors (Okta/Entra) to detect stolen cookie replay attacks and session invalidations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLocalPrefs({ ...localPrefs, sessionDefense: !localPrefs.sessionDefense })}
                className="text-cyan-400 shrink-0 pt-1 cursor-pointer transition-transform"
              >
                {localPrefs.sessionDefense ? (
                  <ToggleRight className="w-8 h-8 text-cyan-400" />
                ) : (
                  <ToggleLeft className="w-8 h-8 text-slate-600" />
                )}
              </button>
            </div>

            {/* 3. Threat Intelligence Analytics */}
            <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-sm">3. Threat Intelligence & Performance Metrics</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                    ANONYMIZED
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Aggregates anonymized latency benchmarks and live threat feed streaming stability to improve global crawler response times.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLocalPrefs({ ...localPrefs, threatAnalytics: !localPrefs.threatAnalytics })}
                className="text-cyan-400 shrink-0 pt-1 cursor-pointer transition-transform"
              >
                {localPrefs.threatAnalytics ? (
                  <ToggleRight className="w-8 h-8 text-cyan-400" />
                ) : (
                  <ToggleLeft className="w-8 h-8 text-slate-600" />
                )}
              </button>
            </div>

            {/* 4. Functional Preferences */}
            <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-sm">4. Terminal State & Filter Memory</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                    FUNCTIONAL
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Remembers your active threat terminal filters, currency preferences, and audit draft domains across reloads.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLocalPrefs({ ...localPrefs, functionalPrefs: !localPrefs.functionalPrefs })}
                className="text-cyan-400 shrink-0 pt-1 cursor-pointer transition-transform"
              >
                {localPrefs.functionalPrefs ? (
                  <ToggleRight className="w-8 h-8 text-cyan-400" />
                ) : (
                  <ToggleLeft className="w-8 h-8 text-slate-600" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#0b1222] border-t border-slate-800 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={handleAcceptAll}
            className="w-full sm:w-auto px-4 py-2 text-xs font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors cursor-pointer"
          >
            Accept All Cookies
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2 text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 sm:flex-none px-5 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5 text-slate-950" />
              <span>Save Cookie Preferences</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
