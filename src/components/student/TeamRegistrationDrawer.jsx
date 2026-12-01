import React, { useState } from 'react';
import Modal from '../common/Modal';
import {
  Users,
  Plus,
  Trash2,
  QrCode,
  CheckCircle2,
  AlertCircle,
  IndianRupee,
  ShieldCheck,
  CreditCard
} from 'lucide-react';
import { eventHubApi } from '../../api/client';

export default function TeamRegistrationDrawer({
  isOpen,
  onClose,
  selectedEvent,
  events,
  onRegistrationSuccess
}) {
  const [eventId, setEventId] = useState(selectedEvent?.id || (events[0]?.id || ''));
  const [teamName, setTeamName] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [members, setMembers] = useState([
    { name: '', email: '', phonenumber: '', role: 'Team Lead' },
    { name: '', email: '', phonenumber: '', role: 'Member 2' }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [registeredSuccess, setRegisteredSuccess] = useState(null);

  // Sync eventId when selectedEvent prop changes
  React.useEffect(() => {
    if (selectedEvent) {
      setEventId(selectedEvent.id);
    }
  }, [selectedEvent]);

  const activeEvent = events.find((e) => e.id === eventId) || selectedEvent || events[0];

  const handleAddMember = () => {
    if (members.length >= (activeEvent?.maxParticipants || 4)) {
      setErrorMsg(`Maximum team size for this event is ${activeEvent?.maxParticipants || 4}.`);
      return;
    }
    setErrorMsg('');
    setMembers([
      ...members,
      { name: '', email: '', phonenumber: '', role: `Member ${members.length + 1}` }
    ]);
  };

  const handleRemoveMember = (index) => {
    if (members.length <= (activeEvent?.minParticipants || 2)) {
      setErrorMsg(`Minimum team size for this event is ${activeEvent?.minParticipants || 2}.`);
      return;
    }
    setErrorMsg('');
    const updated = members.filter((_, i) => i !== index);
    setMembers(updated);
  };

  const handleMemberChange = (index, field, value) => {
    const updated = [...members];
    updated[index][field] = value;
    setMembers(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!teamName.trim()) {
      setErrorMsg('Please enter a team name.');
      return;
    }

    if (!transactionId.trim() && (activeEvent?.registrationFee > 0)) {
      setErrorMsg('Please enter the UPI Transaction ID for verification.');
      return;
    }

    // Verify members
    for (let i = 0; i < members.length; i++) {
      if (!members[i].name || !members[i].email) {
        setErrorMsg(`Please complete name and email for Member ${i + 1}.`);
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const payload = {
        eventId,
        teamName,
        transactionId: transactionId || 'FREE_EVENT_WAIVED',
        members
      };

      const res = await eventHubApi.registerTeam(payload);
      setRegisteredSuccess(res.data.team);
      if (onRegistrationSuccess) {
        onRegistrationSuccess(res.data.team);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Registration failed. Please check inputs.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setRegisteredSuccess(null);
    setTeamName('');
    setTransactionId('');
    setMembers([
      { name: '', email: '', phonenumber: '', role: 'Team Lead' },
      { name: '', email: '', phonenumber: '', role: 'Member 2' }
    ]);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={resetForm}
      title={registeredSuccess ? 'Registration Confirmed!' : 'Team Registration'}
      subtitle={
        registeredSuccess
          ? 'Your team pass has been generated and pre-indexed in Redis for entrance scanning.'
          : 'Enroll your team and secure your event pass via POST /api/v1/teams/register'
      }
      maxWidth="max-w-2xl"
    >
      {registeredSuccess ? (
        /* Success Pass Card */
        <div className="space-y-6 text-center py-4">
          <div className="w-16 h-16 rounded-2xl bg-[#ECFDF5] text-[#10B981] mx-auto flex items-center justify-center border border-[#A7F3D0]">
            <CheckCircle2 size={36} />
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#10B981] bg-[#ECFDF5] px-3 py-1 rounded-full border border-[#A7F3D0]">
              Pass Verified & Redis Pre-Warmed
            </span>
            <h3 className="text-xl font-black text-[#111827] mt-2">
              {registeredSuccess.teamName}
            </h3>
            <p className="text-xs text-[#6B7280] font-mono mt-0.5">
              Team ID: {registeredSuccess.teamId}
            </p>
          </div>

          {/* QR Code Simulation Card */}
          <div className="max-w-xs mx-auto p-5 rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] shadow-snow text-center">
            <div className="w-40 h-40 mx-auto bg-white p-3 rounded-xl border border-[#E5E7EB] flex flex-col items-center justify-center shadow-2xs relative">
              <QrCode size={128} className="text-[#111827]" />
              <div className="absolute inset-x-0 bottom-1 text-[8px] font-mono text-[#6B7280]">
                {registeredSuccess.qrCode}
              </div>
            </div>

            <div className="mt-3 text-xs font-semibold text-[#111827]">
              Digital Turnstile & Food Pass
            </div>
            <p className="text-[11px] text-[#6B7280] mt-0.5">
              Show this QR code at Gate Alpha for sub-3ms check-in.
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={resetForm}
              className="px-6 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white text-xs font-bold shadow-orange-glow transition-all"
            >
              Done & Return to Dashboard
            </button>
          </div>
        </div>
      ) : (
        /* Registration Form */
        <form onSubmit={handleSubmit} className="space-y-5">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B] flex items-center gap-2">
              <AlertCircle size={16} className="flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Event Selector */}
          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              Selected Event
            </label>
            <select
              value={eventId}
              onChange={(e) => setEventId(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
            >
              {events.map((evt) => (
                <option key={evt.id} value={evt.id}>
                  {evt.title} ({evt.department} • ₹{evt.registrationFee})
                </option>
              ))}
            </select>
          </div>

          {/* Team Name & UPI Transaction ID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#111827] mb-1">
                Team Name *
              </label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="e.g. CyberKnights"
                required
                className="w-full px-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#111827] mb-1 flex items-center justify-between">
                <span>UPI Transaction ID *</span>
                <span className="text-[10px] text-[#10B981] font-mono">
                  {activeEvent?.registrationFee ? `₹${activeEvent.registrationFee}` : 'Free'}
                </span>
              </label>
              <div className="relative">
                <CreditCard size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                <input
                  type="text"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="UPI-AXS-10948271038"
                  className="w-full pl-9 pr-3 py-2 text-xs font-mono bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
                />
              </div>
            </div>
          </div>

          {/* Dynamic Repeatable Member Rows */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
                <Users size={14} className="text-[#FF6B00]" />
                Team Members ({members.length} of {activeEvent?.maxParticipants || 4})
              </label>
              <button
                type="button"
                onClick={handleAddMember}
                className="px-2.5 py-1 text-xs font-bold text-[#FF6B00] bg-[#FFF7ED] hover:bg-[#FFEDD5] border border-[#FFEDD5] rounded-lg flex items-center gap-1 transition-colors"
              >
                <Plus size={13} />
                <span>Add Member</span>
              </button>
            </div>

            <div className="space-y-3">
              {members.map((member, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] space-y-2 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#6B7280]">
                      {idx === 0 ? 'Team Leader / Primary Contact' : `Member ${idx + 1}`}
                    </span>
                    {idx > 0 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveMember(idx)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                        title="Remove member"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={member.name}
                      onChange={(e) => handleMemberChange(idx, 'name', e.target.value)}
                      placeholder="Full Name *"
                      required
                      className="px-2.5 py-1.5 text-xs bg-white rounded-lg border border-[#E5E7EB] focus:outline-none focus:border-[#FF6B00]"
                    />
                    <input
                      type="email"
                      value={member.email}
                      onChange={(e) => handleMemberChange(idx, 'email', e.target.value)}
                      placeholder="Campus Email *"
                      required
                      className="px-2.5 py-1.5 text-xs bg-white rounded-lg border border-[#E5E7EB] focus:outline-none focus:border-[#FF6B00]"
                    />
                    <input
                      type="tel"
                      value={member.phonenumber}
                      onChange={(e) => handleMemberChange(idx, 'phonenumber', e.target.value)}
                      placeholder="Phone Number"
                      className="px-2.5 py-1.5 text-xs bg-white rounded-lg border border-[#E5E7EB] focus:outline-none focus:border-[#FF6B00]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Row */}
          <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
            <span className="text-[11px] text-[#6B7280]">
              Endpoint: <code>POST /api/v1/teams/register</code>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 text-xs font-semibold text-[#6B7280] hover:text-[#111827]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 text-xs font-bold rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white flex items-center gap-1.5 shadow-orange-glow transition-all disabled:opacity-50"
              >
                {isSubmitting ? 'Registering Team...' : 'Confirm & Generate Pass'}
              </button>
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
}
