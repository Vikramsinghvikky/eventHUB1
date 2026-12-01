import React, { useState } from 'react';
import Modal from '../common/Modal';
import { Mail, Lock, User, GraduationCap, Shield, ArrowRight } from 'lucide-react';

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = 'signin',
  onAuthSuccess
}) {
  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    setMode(initialMode);
  }, [initialMode, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onClose();
      if (onAuthSuccess) {
        onAuthSuccess({ role, email, fullName });
      }
    }, 450);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'signin' ? 'Sign in to EventHub' : 'Create EventHub Account'}
      subtitle={
        mode === 'signin'
          ? 'Access your registered team passes, rulebook AI, or faculty management'
          : 'Join JNNCE campus event operating system'
      }
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Role Selector Tabs */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-1.5">
            Select Your Role
          </label>
          <div className="grid grid-cols-2 gap-2 bg-[#F8F9FA] p-1 rounded-xl border border-[#E5E7EB]">
            <button
              type="button"
              onClick={() => setRole('student')}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                role === 'student'
                  ? 'bg-white text-[#FF6B00] shadow-snow border border-[#E5E7EB]'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              <GraduationCap size={14} />
              <span>Student</span>
            </button>
            <button
              type="button"
              onClick={() => setRole('faculty')}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                role === 'faculty'
                  ? 'bg-white text-[#FF6B00] shadow-snow border border-[#E5E7EB]'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              <Shield size={14} />
              <span>Faculty</span>
            </button>
          </div>
        </div>

        {/* Full Name for Signup */}
        {mode === 'signup' && (
          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              Full Name
            </label>
            <div className="relative">
              <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
              />
            </div>
          </div>
        )}

        {/* Campus Email */}
        <div>
          <label className="block text-xs font-bold text-[#111827] mb-1">
            Campus Email
          </label>
          <div className="relative">
            <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="yourname@campus.edu"
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-xs font-bold text-[#111827] mb-1">
            Password
          </label>
          <div className="relative">
            <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 px-4 rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-orange-glow flex items-center justify-center gap-1.5 mt-2"
        >
          <span>{loading ? 'Verifying...' : mode === 'signin' ? 'Sign In & Load Card' : 'Create Account & Issue Pass'}</span>
          <ArrowRight size={14} />
        </button>

        {/* Toggle Mode */}
        <div className="pt-2 text-center text-xs text-[#6B7280]">
          {mode === 'signin' ? (
            <span>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('signup')}
                className="font-bold text-[#FF6B00] hover:underline"
              >
                Create one now
              </button>
            </span>
          ) : (
            <span>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('signin')}
                className="font-bold text-[#FF6B00] hover:underline"
              >
                Sign in
              </button>
            </span>
          )}
        </div>
      </form>
    </Modal>
  );
}
