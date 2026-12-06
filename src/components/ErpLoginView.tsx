import React, { useState } from 'react';
import { ArrowLeft, ChefHat, CreditCard, Lock, Mail, ShieldCheck, Store } from 'lucide-react';
import { DEMO_PRESETS, IMG_HERO_BUCKET } from '../data/mockData';
import { useRedBucket } from '../context/RedBucketContext';

export const ErpLoginView: React.FC = () => {
  const { navigate, loginErp, showToast } = useRedBucket();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginErp(0, email || 'manager@redbucket.demo');
  };

  const presetIcons = [Store, ChefHat, CreditCard];

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col justify-center py-8 px-4">
      <div className="max-w-4xl w-full mx-auto bg-white rounded-3xl shadow-warm-lg border border-[#EFE3D6] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Brand Showcase on Desktop */}
        <div className="hidden lg:flex lg:col-span-5 relative bg-gradient-to-br from-[#8F0E1E] via-[#6B0814] to-[#2F0308] text-white p-8 flex-col justify-between">
          <div>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/85 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Storefront</span>
            </button>
            <div className="font-display italic text-4xl text-[#F59E0B] mt-8 mb-2">
              RedBucket ERP
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Manage live Kitchen Display queues, update combo prices &amp; stock availability,
              and track daily store revenue in one unified console.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/15 h-48 mt-6">
            <img
              src={IMG_HERO_BUCKET}
              alt="RedBucket kitchen bucket"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Login Form + Demo Presets */}
        <div className="lg:col-span-7 p-6 sm:p-10">
          <div className="flex items-center justify-between lg:hidden mb-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="w-10 h-10 rounded-xl bg-[#FAF6F0] flex items-center justify-center text-[#1A1A1A] cursor-pointer"
              aria-label="Back to storefront"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="font-display italic text-2xl text-[#C8102E]">RedBucket</span>
            <span className="w-10" />
          </div>

          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C8102E] mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Staff &amp; Operations Portal</span>
          </div>
          <h1 className="text-2xl font-bold text-[#1A1A1A]">Welcome back</h1>
          <p className="text-sm text-[#6E6A65] mt-1 mb-6">
            Sign in with staff credentials or choose a one-click demo role below.
          </p>

          <form onSubmit={handleFormSubmit} className="space-y-3">
            <label className="block">
              <span className="sr-only">Email address</span>
              <div className="flex items-center gap-2.5 px-3.5 h-12 rounded-xl border border-[#EFE3D6] bg-[#FAF6F0]/60 focus-within:border-[#C8102E]">
                <Mail className="w-4 h-4 text-[#6E6A65]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Staff email address"
                  className="w-full bg-transparent text-sm text-[#1A1A1A] outline-none"
                />
              </div>
            </label>

            <label className="block">
              <span className="sr-only">Password</span>
              <div className="flex items-center gap-2.5 px-3.5 h-12 rounded-xl border border-[#EFE3D6] bg-[#FAF6F0]/60 focus-within:border-[#C8102E]">
                <Lock className="w-4 h-4 text-[#6E6A65]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-transparent text-sm text-[#1A1A1A] outline-none"
                />
              </div>
            </label>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => showToast('Use any one-click Demo Login button below')}
                className="text-xs font-semibold text-[#C8102E] hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-sm transition-colors cursor-pointer"
            >
              Sign in to ERP Portal
            </button>
          </form>

          {/* Visual SSO Row */}
          <div className="my-5 flex items-center gap-3 text-xs text-[#6E6A65]">
            <span className="flex-1 h-px bg-[#EFE3D6]" />
            <span>or continue with</span>
            <span className="flex-1 h-px bg-[#EFE3D6]" />
          </div>

          <div className="grid grid-cols-3 gap-2.5 mb-6">
            {[
              { label: 'Apple SSO', icon: '' },
              { label: 'Google SSO', icon: 'G' },
              { label: 'Work Magic Link', icon: '✉' },
            ].map((sso) => (
              <button
                key={sso.label}
                type="button"
                aria-label={sso.label}
                onClick={() => showToast(`${sso.label} preview — use Demo Login below`)}
                className="h-11 rounded-xl border border-[#EFE3D6] bg-white hover:bg-[#FAF6F0] font-bold text-base text-[#1A1A1A] cursor-pointer"
              >
                {sso.icon}
              </button>
            ))}
          </div>

          {/* One-Click Demo Login Presets */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#6E6A65] mb-2.5">
              One-Click Demo Login
            </h2>
            <div className="space-y-2">
              {DEMO_PRESETS.map((preset, idx) => {
                const Icon = presetIcons[idx] ?? Store;
                return (
                  <button
                    key={preset.email}
                    type="button"
                    onClick={() => loginErp(idx)}
                    className="w-full px-4 py-3 rounded-2xl border border-dashed border-[#C8102E]/60 bg-[#FAF6F0]/60 hover:bg-[#FDEBEC] flex items-center gap-3 text-left transition-colors cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white border border-[#EFE3D6] text-[#C8102E] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-[#1A1A1A]">{preset.roleLabel}</div>
                      <div className="text-xs text-[#6E6A65] truncate">
                        {preset.email} · {preset.description}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#C8102E] shrink-0">Enter →</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
