import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChefHat,
  CreditCard,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  Sparkles,
  Store,
} from 'lucide-react';
import { DEMO_PRESETS } from '../data/mockData';
import { useRedBucket } from '../context/RedBucketContext';

type AuthPanelMode = 'signin' | 'magic' | 'forgot' | 'sso';

const SHORT_ROLE_DETAILS = [
  { shortTitle: 'Manager', scope: 'KPIs & Pricing' },
  { shortTitle: 'Chef / KDS', scope: 'Kitchen Queue' },
  { shortTitle: 'Cashier', scope: 'POS & Orders' },
];

export const ErpLoginView: React.FC = () => {
  const { navigate, loginErp, showToast } = useRedBucket();

  const [selectedPreset, setSelectedPreset] = useState(0);
  const [email, setEmail] = useState(DEMO_PRESETS[0].email);
  const [password, setPassword] = useState('demo1234');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberSession, setRememberSession] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);

  const [authMode, setAuthMode] = useState<AuthPanelMode>('signin');
  const [ssoProvider, setSsoProvider] = useState<'Apple' | 'Google'>('Google');
  const [recoveryEmail, setRecoveryEmail] = useState(DEMO_PRESETS[0].email);
  const [codeSent, setCodeSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [generatedCode] = useState('482910');

  const presetIcons = [Store, ChefHat, CreditCard];
  const activePreset = DEMO_PRESETS[selectedPreset] ?? DEMO_PRESETS[0];

  const handleSelectRole = (idx: number) => {
    setSelectedPreset(idx);
    const preset = DEMO_PRESETS[idx] ?? DEMO_PRESETS[0];
    setEmail(preset.email);
    setPassword('demo1234');
    setFormError(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    if (password.trim().length < 4) {
      setFormError('Password must be at least 4 characters.');
      return;
    }
    setFormError(null);
    const matchingPresetIdx = DEMO_PRESETS.findIndex(
      (p) => p.email.toLowerCase() === trimmedEmail.toLowerCase()
    );
    if (matchingPresetIdx >= 0) {
      loginErp(matchingPresetIdx);
    } else {
      loginErp(selectedPreset, trimmedEmail);
    }
  };

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryEmail.trim() || !recoveryEmail.includes('@')) {
      setFormError('Enter a valid email address to receive your code.');
      return;
    }
    setFormError(null);
    setCodeSent(true);
    showToast(`Demo verification code: ${generatedCode}`);
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput.trim() !== generatedCode) {
      setFormError(`Invalid code. Use demo code ${generatedCode}.`);
      return;
    }
    setFormError(null);
    const matchIdx = DEMO_PRESETS.findIndex(
      (p) => p.email.toLowerCase() === recoveryEmail.trim().toLowerCase()
    );
    loginErp(matchIdx >= 0 ? matchIdx : selectedPreset, matchIdx >= 0 ? undefined : recoveryEmail);
  };

  const openAuthFlow = (mode: AuthPanelMode, provider?: 'Apple' | 'Google') => {
    setFormError(null);
    setCodeSent(false);
    setOtpInput('');
    setRecoveryEmail(email || activePreset.email);
    if (provider) setSsoProvider(provider);
    setAuthMode(mode);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col justify-center py-6 sm:py-10 px-4">
      <div className="max-w-[520px] w-full mx-auto bg-white rounded-[28px] shadow-warm-lg border border-[#EFE3D6] p-5 sm:p-8">
        {/* Clean Top Navigation Bar (All Viewports) */}
        <div className="flex items-center justify-between pb-5 mb-5 border-b border-[#EFE3D6]">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FAF6F0] hover:bg-[#FDEBEC] text-xs font-semibold text-[#1A1A1A] hover:text-[#C8102E] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Storefront</span>
          </button>

          <span className="font-display italic text-2xl sm:text-[28px] text-[#C8102E] leading-none">
            RedBucket
          </span>
        </div>

        {authMode === 'signin' && (
          <>
            <div className="mb-5">
              <h1 className="text-2xl sm:text-[28px] font-bold text-[#1A1A1A] tracking-tight">
                Welcome back
              </h1>
              <p className="text-sm text-[#6E6A65] mt-1">
                Pick a role preset to prefill credentials or sign in with your work email.
              </p>
            </div>

            {/* Interactive Role Preset Selector Cards */}
            <div className="mb-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6E6A65] mb-2">
                Select Role
              </div>
              <div className="grid grid-cols-3 gap-2">
                {DEMO_PRESETS.map((preset, idx) => {
                  const Icon = presetIcons[idx] ?? Store;
                  const active = selectedPreset === idx;
                  const info = SHORT_ROLE_DETAILS[idx];
                  return (
                    <button
                      key={preset.email}
                      type="button"
                      onClick={() => handleSelectRole(idx)}
                      className={`px-2.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#FDEBEC] border-[#C8102E] text-[#1A1A1A] shadow-xs'
                          : 'bg-[#FAF6F0]/70 border-[#EFE3D6] text-[#6E6A65] hover:border-[#C8102E]/40 hover:text-[#1A1A1A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <Icon
                          className={`w-4 h-4 ${active ? 'text-[#C8102E]' : 'text-[#6E6A65]'}`}
                        />
                        {active && <Check className="w-3.5 h-3.5 text-[#C8102E]" />}
                      </div>
                      <div className="text-xs font-bold text-[#1A1A1A] truncate">
                        {info?.shortTitle ?? preset.roleLabel}
                      </div>
                      <div className="text-[10px] text-[#6E6A65] truncate">{info?.scope}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Credentials Form */}
            <form onSubmit={handleFormSubmit} className="space-y-3" noValidate>
              <label className="block">
                <span className="text-xs font-semibold text-[#1A1A1A] mb-1 block">Work Email</span>
                <div className="flex items-center gap-2.5 px-3.5 h-11 rounded-xl border border-[#EFE3D6] bg-[#FAF6F0]/60 focus-within:border-[#C8102E] focus-within:bg-white transition-colors">
                  <Mail className="w-4 h-4 text-[#6E6A65] shrink-0" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setFormError(null);
                    }}
                    placeholder="name@redbucket.demo"
                    className="w-full bg-transparent text-sm text-[#1A1A1A] outline-none"
                  />
                </div>
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-[#1A1A1A] mb-1 block">Password</span>
                <div className="flex items-center gap-2.5 px-3.5 h-11 rounded-xl border border-[#EFE3D6] bg-[#FAF6F0]/60 focus-within:border-[#C8102E] focus-within:bg-white transition-colors">
                  <Lock className="w-4 h-4 text-[#6E6A65] shrink-0" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setFormError(null);
                    }}
                    placeholder="Enter password"
                    className="w-full bg-transparent text-sm text-[#1A1A1A] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="text-[#6E6A65] hover:text-[#1A1A1A] p-1 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </label>

              {formError && (
                <p role="alert" className="text-xs font-semibold text-[#C8102E]">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-between pt-0.5 pb-1">
                <label className="inline-flex items-center gap-2 text-xs text-[#6E6A65] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberSession}
                    onChange={(e) => setRememberSession(e.target.checked)}
                    className="w-3.5 h-3.5 accent-[#C8102E] rounded cursor-pointer"
                  />
                  <span>Keep me signed in</span>
                </label>

                <button
                  type="button"
                  onClick={() => openAuthFlow('forgot')}
                  className="text-xs font-semibold text-[#C8102E] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Sign in as {SHORT_ROLE_DETAILS[selectedPreset]?.shortTitle ?? 'Staff'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Interactive SSO & Passcode Options */}
            <div className="my-5 flex items-center gap-3 text-xs text-[#6E6A65]">
              <span className="flex-1 h-px bg-[#EFE3D6]" />
              <span>or continue with</span>
              <span className="flex-1 h-px bg-[#EFE3D6]" />
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-5">
              <button
                type="button"
                onClick={() => openAuthFlow('sso', 'Apple')}
                className="h-11 rounded-xl border border-[#EFE3D6] bg-white hover:bg-[#FAF6F0] hover:border-[#1A1A1A]/30 font-semibold text-xs sm:text-sm text-[#1A1A1A] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
                  <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                </svg>
                <span>Apple</span>
              </button>
              <button
                type="button"
                onClick={() => openAuthFlow('sso', 'Google')}
                className="h-11 rounded-xl border border-[#EFE3D6] bg-white hover:bg-[#FAF6F0] hover:border-[#1A1A1A]/30 font-semibold text-xs sm:text-sm text-[#1A1A1A] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span className="font-bold text-[#C8102E]">G</span>
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => openAuthFlow('magic')}
                className="h-11 rounded-xl border border-[#EFE3D6] bg-white hover:bg-[#FAF6F0] hover:border-[#1A1A1A]/30 font-semibold text-xs sm:text-sm text-[#1A1A1A] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5 text-[#C8102E] shrink-0" />
                <span>Passcode</span>
              </button>
            </div>

            {/* Clean One-Click Demo Quick Launch Strip */}
            <div className="pt-4 border-t border-[#EFE3D6] flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E6A65]">
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Quick 1-click entry:</span>
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {DEMO_PRESETS.map((preset, idx) => (
                  <button
                    key={preset.email}
                    type="button"
                    onClick={() => loginErp(idx)}
                    className="px-3 py-1.5 rounded-lg bg-[#FAF6F0] hover:bg-[#C8102E] text-[#1A1A1A] hover:text-white border border-[#EFE3D6] hover:border-[#C8102E] text-xs font-bold transition-colors cursor-pointer"
                  >
                    {SHORT_ROLE_DETAILS[idx]?.shortTitle ?? preset.roleLabel} →
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Interactive Passcode & Forgot Password Flow */}
        {(authMode === 'magic' || authMode === 'forgot') && (
          <div className="py-1">
            <button
              type="button"
              onClick={() => openAuthFlow('signin')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8102E] hover:underline mb-4 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to password sign in</span>
            </button>

            <h1 className="text-2xl font-bold text-[#1A1A1A]">
              {authMode === 'forgot' ? 'Reset access via code' : 'Sign in with 6-digit code'}
            </h1>
            <p className="text-sm text-[#6E6A65] mt-1 mb-5">
              {codeSent
                ? `Enter the 6-digit verification code sent to ${recoveryEmail}.`
                : 'Enter your work email and we will generate a one-time demo verification code.'}
            </p>

            {!codeSent ? (
              <form onSubmit={handleSendCode} className="space-y-4">
                <label className="block">
                  <span className="text-xs font-semibold text-[#1A1A1A] mb-1 block">Work Email</span>
                  <div className="flex items-center gap-2.5 px-3.5 h-11 rounded-xl border border-[#EFE3D6] bg-[#FAF6F0]/60 focus-within:border-[#C8102E]">
                    <Mail className="w-4 h-4 text-[#6E6A65]" />
                    <input
                      type="email"
                      value={recoveryEmail}
                      onChange={(e) => {
                        setRecoveryEmail(e.target.value);
                        setFormError(null);
                      }}
                      placeholder="admin@redbucket.demo"
                      className="w-full bg-transparent text-sm text-[#1A1A1A] outline-none"
                    />
                  </div>
                </label>

                {formError && (
                  <p role="alert" className="text-xs font-semibold text-[#C8102E]">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  Send verification code
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyCode} className="space-y-4">
                <div className="rounded-xl bg-[#FFF4EA] border border-[#EFE3D6] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#6E6A65]">
                    Demo code:{' '}
                    <strong className="font-mono-num text-[#1A1A1A]">{generatedCode}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setOtpInput(generatedCode);
                      setFormError(null);
                    }}
                    className="font-bold text-[#C8102E] hover:underline cursor-pointer"
                  >
                    Auto-fill
                  </button>
                </div>

                <label className="block">
                  <span className="text-xs font-semibold text-[#1A1A1A] mb-1 block">
                    6-Digit Code
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otpInput}
                    onChange={(e) => {
                      setOtpInput(e.target.value);
                      setFormError(null);
                    }}
                    placeholder="482910"
                    className="w-full h-12 px-4 rounded-xl border border-[#EFE3D6] bg-[#FAF6F0]/60 focus:border-[#C8102E] focus:bg-white text-center font-mono-num text-lg font-bold tracking-[0.35em] outline-none"
                  />
                </label>

                {formError && (
                  <p role="alert" className="text-xs font-semibold text-[#C8102E]">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  Verify &amp; Enter Console
                </button>
              </form>
            )}
          </div>
        )}

        {/* Interactive SSO Account Chooser Flow */}
        {authMode === 'sso' && (
          <div className="py-1">
            <button
              type="button"
              onClick={() => openAuthFlow('signin')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8102E] hover:underline mb-4 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to password sign in</span>
            </button>

            <h1 className="text-2xl font-bold text-[#1A1A1A]">Continue with {ssoProvider}</h1>
            <p className="text-sm text-[#6E6A65] mt-1 mb-5">
              Choose a verified RedBucket workspace account to sign in immediately.
            </p>

            <div className="space-y-2.5">
              {DEMO_PRESETS.map((preset, idx) => {
                const Icon = presetIcons[idx] ?? Store;
                return (
                  <button
                    key={preset.email}
                    type="button"
                    onClick={() => loginErp(idx)}
                    className="w-full p-3.5 rounded-2xl border border-[#EFE3D6] bg-[#FAF6F0]/60 hover:bg-[#FDEBEC] hover:border-[#C8102E] flex items-center gap-3 text-left transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#EFE3D6] text-[#C8102E] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-[#1A1A1A]">{preset.roleLabel}</div>
                      <div className="text-xs text-[#6E6A65]">{preset.email}</div>
                    </div>
                    <span className="text-xs font-bold text-[#C8102E] shrink-0">Continue →</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
