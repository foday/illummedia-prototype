import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, Sparkles, CheckCircle2, ShieldCheck, Zap, Globe } from 'lucide-react';
import React, { useState } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'login' | 'subscribe';
}

export default function Modals({ isOpen, onClose, type }: ModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'weekly' | 'catalyst'>('weekly');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setEmail('');
    setPassword('');
    setSubmitted(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md"
            id="modal-backdrop"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-100"
            id="modal-card"
          >
            {/* Header branding */}
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-150 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded bg-orange-500 flex items-center justify-center text-white text-xs font-bold">
                  Il
                </div>
                <span className="font-sans font-bold text-slate-800 text-sm tracking-tight">
                  Illummedia {type === 'login' ? 'Access Portal' : 'Weekly Index'}
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-slate-600 rounded-full p-1 hover:bg-slate-100 transition-colors"
                aria-label="Close modal"
                id="close-modal-btn"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content body */}
            <div className="p-6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-6"
                  id="modal-success-screen"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  {type === 'login' ? (
                    <>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Welcome Back!</h3>
                      <p className="text-slate-500 text-sm mb-6 px-4">
                        You have successfully authenticated to the Illummedia Workspace. Your current SEO Mesh telemetry status is active.
                      </p>
                      <button
                        onClick={onClose}
                        className="w-full bg-slate-900 text-white rounded-lg py-2.5 font-medium hover:bg-slate-800 transition-colors text-sm"
                        id="success-login-continue-btn"
                      >
                        Launch Terminal
                      </button>
                    </>
                  ) : (
                    <>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Subscription Confirmed!</h3>
                      <p className="text-slate-500 text-sm mb-6 px-4">
                        Thank you for subscribing to the weekly AI Search Insights digest. Expect your first briefing this Friday.
                      </p>
                      <button
                        onClick={onClose}
                        className="w-full bg-orange-500 text-white rounded-lg py-2.5 font-medium hover:bg-orange-600 transition-colors text-sm"
                        id="success-sub-continue-btn"
                      >
                        Done
                      </button>
                    </>
                  )}
                </motion.div>
              ) : type === 'login' ? (
                /* Login Content */
                <form onSubmit={handleSubmit} className="space-y-4" id="login-form">
                  <div className="text-center mb-4">
                    <h3 className="text-xl font-bold text-slate-900">Secure Client Access</h3>
                    <p className="text-slate-500 text-xs mt-1">
                      Access your ongoing GEO scan reports & partnership mesh telemetry dashboard.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 block">Workspace Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors bg-slate-50/50"
                        id="login-email-input"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-600">Secure Pin / Password</label>
                      <a href="#about" onClick={onClose} className="text-xs text-orange-600 hover:underline">Forgot?</a>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        required
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors bg-slate-50/50"
                        id="login-password-input"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 py-1">
                    <input type="checkbox" id="remember" className="w-4 h-4 accent-orange-600 rounded" />
                    <label htmlFor="remember" className="text-xs text-slate-500 select-none">
                      Keep workspace active for 30 days
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 mt-4"
                    id="submit-login-btn"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Sign In to Node
                  </button>

                  <div className="text-center pt-2">
                    <span className="text-xs text-slate-400">
                      Need server credentials? <span className="text-orange-600 font-medium cursor-pointer" onClick={() => handleReset()}>Request Sandbox</span>
                    </span>
                  </div>
                </form>
              ) : (
                /* Subscribe Content */
                <form onSubmit={handleSubmit} className="space-y-4" id="subscribe-form">
                  <div className="text-center mb-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 stroke-orange-500 text-orange-700 text-2xs font-semibold mb-1">
                      <Sparkles className="w-3 h-3 text-orange-500" />
                      Weekly Intelligence Bulletin
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">Dominate Gen-AI Search</h3>
                    <p className="text-slate-500 text-xs mt-1">
                      Get premium index telemetry, ChatGPT-5 system prompts, and local schema guides directly in your mailbox.
                    </p>
                  </div>

                  {/* Pricing Cards selection */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div
                      onClick={() => setSelectedPlan('weekly')}
                      className={`cursor-pointer border p-3 rounded-xl transition-all select-none ${
                        selectedPlan === 'weekly'
                          ? 'border-orange-500 bg-orange-50/20 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50/10'
                      }`}
                      id="plan-weekly"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-800">Weekly Digest</span>
                        <div className={`w-3 h-3 rounded-full border flex items-center justify-center ${selectedPlan === 'weekly' ? 'border-orange-500 bg-orange-500' : 'border-slate-300'}`}>
                          {selectedPlan === 'weekly' && <div className="w-1 h-1 bg-white rounded-full" />}
                        </div>
                      </div>
                      <p className="text-3xs text-slate-500 leading-normal">
                        Every Friday. Major LLM updates & directory listings.
                      </p>
                      <div className="mt-2 text-sm font-bold text-slate-900">Free Forever</div>
                    </div>

                    <div
                      onClick={() => setSelectedPlan('catalyst')}
                      className={`cursor-pointer border p-3 rounded-xl transition-all select-none ${
                        selectedPlan === 'catalyst'
                          ? 'border-orange-500 bg-orange-50/20 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50/10'
                      }`}
                      id="plan-catalyst"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                          <Zap className="w-3 h-3 text-orange-500 fill-orange-500" />
                          GEO Catalyst
                        </span>
                        <div className={`w-3 h-3 rounded-full border flex items-center justify-center ${selectedPlan === 'catalyst' ? 'border-orange-500 bg-orange-500' : 'border-slate-300'}`}>
                          {selectedPlan === 'catalyst' && <div className="w-1 h-1 bg-white rounded-full" />}
                        </div>
                      </div>
                      <p className="text-3xs text-slate-500 leading-normal">
                        Self-serve programmatic GEO sweeps & daily crawl insights.
                      </p>
                      <div className="mt-2 text-sm font-bold text-slate-900">
                        $45<span className="text-3xs font-medium text-slate-400">/mo</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 block">Deliver Intelligence To</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors bg-slate-50/50"
                        id="subscribe-email-input"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 mt-2"
                    id="submit-subscribe-btn"
                  >
                    <Globe className="w-4 h-4" />
                    Ensure Search Dominance
                  </button>

                  <div className="text-center pt-1.5">
                    <p className="text-3xs text-slate-400 leading-normal">
                      By entering your address you join our semantic routing network. You can opt out any time. Secure transmission guaranteed.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
