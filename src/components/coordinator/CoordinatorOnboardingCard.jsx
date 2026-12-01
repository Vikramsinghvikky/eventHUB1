import React, { useState } from 'react';
import {
  ShieldCheck,
  Building,
  CreditCard,
  User,
  KeyRound,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { eventHubApi } from '../../api/client';
import StatusBadge from '../common/StatusBadge';

export default function CoordinatorOnboardingCard({
  events,
  onboardedCoordinator,
  onOnboardSuccess
}) {
  const [formData, setFormData] = useState({
    eventId: events[0]?.id || '',
    invitationCode: '',
    accountHolderName: '',
    accountNumber: '',
    ifscCode: '',
    bankName: '',
    upiId: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.invitationCode || !formData.accountHolderName || !formData.accountNumber) {
      setFeedback({ type: 'error', message: 'Please provide invitation code and bank account details.' });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    try {
      const res = await eventHubApi.onboardCoordinator({
        ...formData,
        bankDetails: {
          accountHolderName: formData.accountHolderName,
          accountNumber: formData.accountNumber,
          ifscCode: formData.ifscCode,
          bankName: formData.bankName,
          upiId: formData.upiId
        }
      });
      setFeedback({ type: 'success', message: res.data.message });
      if (onOnboardSuccess) onOnboardSuccess(res.data.coordinator);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Onboarding failed.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-snow space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-[#111827]">
              Student Coordinator Onboarding & Honorarium Ledger
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              Verified Role
            </span>
          </div>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Submit faculty invite token and banking details for verified event-day scanning authorization
          </p>
        </div>
        <div className="w-8 h-8 rounded-xl bg-[#ECFDF5] text-[#10B981] flex items-center justify-center">
          <ShieldCheck size={18} />
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
              : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 size={16} className="text-[#10B981] flex-shrink-0" />
          ) : (
            <AlertCircle size={16} className="text-[#EF4444] flex-shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Row 1: Event & Invitation Code */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              Assigned Event *
            </label>
            <select
              value={formData.eventId}
              onChange={(e) => setFormData({ ...formData, eventId: e.target.value })}
              className="w-full px-3 py-2 text-xs font-semibold bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
            >
              {events.map((evt) => (
                <option key={evt.id} value={evt.id}>
                  {evt.title} ({evt.department})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              Faculty Invitation Code *
            </label>
            <div className="relative">
              <KeyRound size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="text"
                value={formData.invitationCode}
                onChange={(e) => setFormData({ ...formData, invitationCode: e.target.value })}
                placeholder="e.g. INV-884291"
                required
                className="w-full pl-9 pr-3 py-2 text-xs font-mono font-bold uppercase bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
              />
            </div>
          </div>
        </div>

        {/* Banking Details Header */}
        <div className="pt-2 border-t border-[#F3F4F6]">
          <div className="text-xs font-bold text-[#111827] flex items-center gap-1.5 mb-2">
            <Building size={14} className="text-[#FF6B00]" />
            Direct Honorarium & Reimbursement Account
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-[#6B7280] mb-1">
                Account Holder Name *
              </label>
              <input
                type="text"
                value={formData.accountHolderName}
                onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
                placeholder="As per bank passbook"
                required
                className="w-full px-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#6B7280] mb-1">
                Account Number *
              </label>
              <input
                type="text"
                value={formData.accountNumber}
                onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                placeholder="Bank account number"
                required
                className="w-full px-3 py-2 text-xs font-mono bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#6B7280] mb-1">
                IFSC Code *
              </label>
              <input
                type="text"
                value={formData.ifscCode}
                onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value.toUpperCase() })}
                placeholder="e.g. HDFC0001824"
                required
                className="w-full px-3 py-2 text-xs font-mono uppercase bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            <div>
              <label className="block text-[11px] font-bold text-[#6B7280] mb-1">
                Bank & Branch Name
              </label>
              <input
                type="text"
                value={formData.bankName}
                onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                placeholder="e.g. HDFC Bank, Campus Branch"
                className="w-full px-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#6B7280] mb-1">
                UPI ID (Instant Disbursement)
              </label>
              <input
                type="text"
                value={formData.upiId}
                onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                placeholder="username@okhdfcbank"
                className="w-full px-3 py-2 text-xs font-mono bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
          <span className="text-[11px] text-[#6B7280]">
            Endpoint: <code>POST /api/v1/users/onboard-coordinator</code>
          </span>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 text-xs font-bold rounded-xl bg-[#10B981] hover:bg-[#059669] text-white flex items-center gap-1.5 transition-all shadow-snow disabled:opacity-50"
          >
            {isSubmitting ? 'Verifying Credentials...' : 'Submit & Activate Scanner Permissions'}
          </button>
        </div>
      </form>
    </div>
  );
}
