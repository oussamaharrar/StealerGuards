import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, KeyRound, Lock, CheckCircle2, AlertCircle, Cpu, ShieldAlert } from 'lucide-react';

interface CyberCaptchaProps {
  onVerify: (verified: boolean) => void;
  isVerified: boolean;
  theme?: 'cyan' | 'red';
  label?: string;
}

type CaptchaMode = 'slider' | 'cipher';

export const CyberCaptcha: React.FC<CyberCaptchaProps> = ({
  onVerify,
  isVerified,
  theme = 'cyan',
  label = 'Human SecOps Verification'
}) => {
  const [mode, setMode] = useState<CaptchaMode>('slider');
  const [sliderPosition, setSliderPosition] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [cipherQuestion, setCipherQuestion] = useState<{ q: string; a: number }>({ q: '', a: 0 });
  const [cipherInput, setCipherInput] = useState<string>('');
  const [cipherError, setCipherError] = useState<boolean>(false);

  const sliderTrackRef = useRef<HTMLDivElement>(null);

  // Generate a random cipher question
  const generateCipher = () => {
    const num1 = Math.floor(Math.random() * 15) + 5;
    const num2 = Math.floor(Math.random() * 12) + 3;
    setCipherQuestion({
      q: `Verify Hash Checksum: ${num1} + ${num2} = ?`,
      a: num1 + num2
    });
    setCipherInput('');
    setCipherError(false);
  };

  useEffect(() => {
    generateCipher();
  }, []);

  const handleSliderMouseDown = () => {
    if (isVerified) return;
    setIsDragging(true);
  };

  const handleSliderMouseMove = (e: React.MouseEvent | MouseEvent) => {
    if (!isDragging || isVerified || !sliderTrackRef.current) return;
    const rect = sliderTrackRef.current.getBoundingClientRect();
    const trackWidth = rect.width - 44; // button width
    const mouseX = e.clientX - rect.left - 22;
    const boundedPos = Math.max(0, Math.min(trackWidth, mouseX));
    const percentage = (boundedPos / trackWidth) * 100;
    setSliderPosition(percentage);

    if (percentage >= 92) {
      setIsDragging(false);
      setSliderPosition(100);
      onVerify(true);
    }
  };

  const handleSliderMouseUp = () => {
    if (isVerified) return;
    setIsDragging(false);
    if (sliderPosition < 92) {
      setSliderPosition(0);
    }
  };

  // Global mouse handlers for smooth drag release
  useEffect(() => {
    if (isDragging) {
      const onMove = (e: MouseEvent) => handleSliderMouseMove(e);
      const onUp = () => handleSliderMouseUp();
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
      return () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
    }
  }, [isDragging, sliderPosition, isVerified]);

  const handleCipherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseInt(cipherInput.trim(), 10) === cipherQuestion.a) {
      setCipherError(false);
      onVerify(true);
    } else {
      setCipherError(true);
      setTimeout(() => generateCipher(), 1200);
    }
  };

  const handleReset = () => {
    onVerify(false);
    setSliderPosition(0);
    generateCipher();
  };

  const isRed = theme === 'red';
  const accentColor = isRed ? 'text-red-400' : 'text-cyan-400';
  const borderAccent = isRed ? 'border-red-900/60' : 'border-cyan-900/60';
  const bgBadge = isRed ? 'bg-red-950/60 text-red-300' : 'bg-cyan-950/60 text-cyan-300';
  const buttonBg = isRed ? 'bg-red-500 hover:bg-red-400' : 'bg-cyan-400 hover:bg-cyan-300';

  return (
    <div className={`p-3.5 rounded-xl bg-[#060a14] border ${borderAccent} space-y-3 font-sans transition-all`}>
      {/* Top Header */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <div className={`w-5 h-5 rounded flex items-center justify-center ${bgBadge} border ${borderAccent}`}>
            {isVerified ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : isRed ? (
              <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
            ) : (
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
            )}
          </div>
          <span className="font-mono text-[11px] font-bold text-slate-200">
            {label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Mode Switcher */}
          {!isVerified && (
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'slider' ? 'cipher' : 'slider');
                handleReset();
              }}
              className="text-[10px] font-mono text-slate-400 hover:text-slate-200 underline decoration-slate-600 transition-colors cursor-pointer"
            >
              {mode === 'slider' ? 'Use Math Check' : 'Use Slide Token'}
            </button>
          )}

          <button
            type="button"
            onClick={handleReset}
            title="Reset challenge"
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Challenge Area */}
      {isVerified ? (
        <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/40 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2 text-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-bold">HUMAN OPERATOR VERIFIED (TOKEN VALID)</span>
          </div>
          <span className="text-[10px] text-emerald-400/80">256-BIT PASSED</span>
        </div>
      ) : mode === 'slider' ? (
        <div className="space-y-1.5">
          <div
            ref={sliderTrackRef}
            className="relative h-11 rounded-lg bg-[#03060c] border border-slate-800 p-1 flex items-center select-none overflow-hidden"
          >
            {/* Fill Bar */}
            <div
              className={`absolute left-0 top-0 bottom-0 ${
                isRed ? 'bg-red-950/70 border-r border-red-500' : 'bg-cyan-950/70 border-r border-cyan-500'
              } transition-all`}
              style={{ width: `${sliderPosition}%` }}
            />

            {/* Slider Hint Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-[11px] font-mono text-slate-400 tracking-wider">
              {sliderPosition > 20 ? 'RELEASING CIPHER LOCK...' : 'SLIDE TO VERIFY (NO SPAM)'}
            </div>

            {/* Drag Handle */}
            <div
              onMouseDown={handleSliderMouseDown}
              className={`relative z-10 w-9 h-9 rounded-md flex items-center justify-center cursor-grab active:cursor-grabbing text-slate-950 font-bold shadow-lg transition-transform ${buttonBg}`}
              style={{
                transform: `translateX(${((sliderPosition / 100) * ((sliderTrackRef.current?.getBoundingClientRect().width || 300) - 44))}px)`
              }}
            >
              <KeyRound className="w-4 h-4 text-slate-950" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>Anti-Bot Shield</span>
            <span>Drag key fully to the right</span>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex-1 p-2 rounded-lg bg-[#03060c] border border-slate-800 font-mono text-xs text-slate-300 flex items-center justify-between">
              <span className={accentColor}>{cipherQuestion.q}</span>
              <Cpu className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <input
              type="number"
              value={cipherInput}
              onChange={(e) => setCipherInput(e.target.value)}
              placeholder="Answer"
              className="w-20 p-2 rounded-lg bg-[#03060c] border border-slate-700 text-white font-mono text-xs text-center focus:outline-none focus:border-cyan-400"
            />
            <button
              type="button"
              onClick={handleCipherSubmit}
              className={`px-3 py-2 rounded-lg text-xs font-bold text-slate-950 ${buttonBg} transition-colors cursor-pointer`}
            >
              Verify
            </button>
          </div>
          {cipherError && (
            <div className="flex items-center gap-1.5 text-[11px] text-red-400 font-mono">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Checksum mismatch. Recalculating...</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
