import React, { useState } from 'react';
import {
  ShieldCheck,
  Copy,
  Check,
  Send,
  UserPlus,
  Clock,
  Sparkles,
  KeyRound
} from 'lucide-react';
import { eventHubApi } from '../../api/client';
import StatusBadge from '../common/StatusBadge';

export default function CoordinatorInviteCard({
  event,
  inviteCodes,
  onInviteGenerated
}) {
  const [studentEmail, setStudentEmail] = useState('');
  const [generatedCode, setGeneratedCode] = useState(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!studentEmail.trim()) {
      setErrorMsg('Please enter a student email address.');
      return;
    }
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await eventHubApi.generateCoordinatorInvite(event.id, studentEmail);
      setGeneratedCode(res.data.code);
      setStudentEmail('');
      if (onInviteGenerated) onInviteGenerated(res.data);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to generate invite code.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const eventInvites = inviteCodes.filter((i) => i.eventId === event.id);

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-snow space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6]">
        <div>
          <h3 className="text-sm font-bold text-[#111827] flex items-center gap-2">
            Coordinator Invitation Manager
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              RBAC
            </span>
          </h3>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Grant turnstile scanning and food pass clearance to student volunteers
          </p>
        </div>
        <div className="w-8 h-8 rounded-xl bg-orange-50 text-[#FF6B00] flex items-center justify-center">
          <KeyRound size={16} />
        </div>
      </div>

      {/* Invite Code Generator Form */}
      <form onSubmit={handleGenerate} className="space-y-3">
        {errorMsg && (
          <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
            {errorMsg}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <UserPlus size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="email"
              value={studentEmail}
              onChange={(e) => setStudentEmail(e.target.value)}
              placeholder="Enter student email (e.g. volunteer.coord@campus.edu)"
              className="w-full pl-10 pr-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-orange-glow flex items-center justify-center gap-1.5 whitespace-nowrap disabled:opacity-50"
          >
            <KeyRound size={13} />
            <span>{loading ? 'Generating...' : 'Generate Invite Code'}</span>
          </button>
        </div>
      </form>

      {/* Recently Generated Code Alert Card */}
      {generatedCode && (
        <div className="p-3.5 rounded-2xl bg-[#FFF7ED] border border-[#FFEDD5] flex items-center justify-between gap-3 animate-in fade-in-50">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#C2410C]">
              New Invitation Code Generated
            </div>
            <div className="text-base font-black font-mono text-[#9A3412] mt-0.5 tracking-wider">
              {generatedCode}
            </div>
            <div className="text-[11px] text-[#C2410C]/80 mt-0.5">
              Send this code to the student coordinator for onboarding.
            </div>
          </div>

          <button
            onClick={() => handleCopy(generatedCode)}
            className="px-3 py-1.5 rounded-xl bg-white border border-[#FFEDD5] text-[#FF6B00] hover:bg-[#FFF7ED] text-xs font-bold transition-all shadow-2xs flex items-center gap-1.5"
          >
            {copied ? (
              <>
                <Check size={14} className="text-[#10B981]" />
                <span className="text-[#10B981]">Copied!</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Existing Invites Table */}
      <div>
        <div className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider mb-2">
          Event Coordinator Invites ({eventInvites.length})
        </div>

        {eventInvites.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#F3F4F6] text-[#9CA3AF] text-[10px] uppercase font-bold tracking-wider">
                  <th className="pb-2">Code</th>
                  <th className="pb-2">Recipient Email</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {eventInvites.map((inv) => (
                  <tr key={inv.id} className="hover:bg-[#F8F9FA]/80">
                    <td className="py-2.5 font-mono font-bold text-[#111827]">
                      {inv.code}
                    </td>
                    <td className="py-2.5 text-[#6B7280] truncate max-w-[180px]">
                      {inv.studentEmail}
                    </td>
                    <td className="py-2.5">
                      <StatusBadge status={inv.status} size="xs" />
                    </td>
                    <td className="py-2.5 text-right">
                      <button
                        onClick={() => handleCopy(inv.code)}
                        className="text-[#6B7280] hover:text-[#FF6B00] font-semibold text-[11px] inline-flex items-center gap-1"
                        title="Copy code"
                      >
                        <Copy size={12} />
                        <span>Copy</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-3 bg-[#F8F9FA] rounded-xl border border-dashed border-[#E5E7EB] text-xs text-[#6B7280]">
            No invites generated for this event yet.
          </div>
        )}
      </div>
    </div>
  );
}
