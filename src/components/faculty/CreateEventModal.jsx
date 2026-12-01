import React, { useState } from 'react';
import Modal from '../common/Modal';
import { Layers, Calendar, MapPin, IndianRupee, Users, FileText, Check } from 'lucide-react';
import { eventHubApi } from '../../api/client';

export default function CreateEventModal({ isOpen, onClose, onEventCreated }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Hackathon',
    department: 'AIML',
    venue: '',
    startDate: '2026-11-28T09:00',
    endDate: '2026-11-29T11:00',
    registrationEndDate: '2026-11-26T23:59',
    maxParticipants: 4,
    minParticipants: 2,
    registrationFee: 499,
    rules: '1. Teams must consist of 2-4 undergraduate students.\n2. Projects must be created from scratch during the hackathon.\n3. Submission must include GitHub repo and demo pitch.'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.venue) {
      setErrorMsg('Please enter Event Title and Venue.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const res = await eventHubApi.createEvent(formData);
      if (onEventCreated) onEventCreated(res.data);
      onClose();
    } catch (err) {
      setErrorMsg(err.message || 'Failed to create event.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Campus Event"
      subtitle="Publish a technical competition and provision its Qdrant collection (POST /api/v1/events)"
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
            {errorMsg}
          </div>
        )}

        {/* Title */}
        <div>
          <label className="block text-xs font-bold text-[#111827] mb-1">
            Event Title *
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g. HackPulse 2026: 24h AI & Systems Hackathon"
            required
            className="w-full px-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
          />
        </div>

        {/* Category & Department */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
            >
              <option value="Hackathon">Hackathon</option>
              <option value="Coding">Coding Duel</option>
              <option value="Robotics">Robotics & Combat</option>
              <option value="Cybersecurity">Cybersecurity CTF</option>
              <option value="Entrepreneurship">Entrepreneurship & Pitch</option>
              <option value="Gaming">Esports / Gaming</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              Host Academic Department
            </label>
            <select
              value={formData.department}
              onChange={(e) => handleChange('department', e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
            >
              <option value="AIML">Artificial Intelligence & ML</option>
              <option value="CSE">Computer Science & Engg</option>
              <option value="ISE">Information Science & Engg</option>
              <option value="ECE">Electronics & Communication</option>
              <option value="MECH">Mechanical Engineering</option>
            </select>
          </div>
        </div>

        {/* Venue & Fee */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              Venue Location *
            </label>
            <div className="relative">
              <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="text"
                value={formData.venue}
                onChange={(e) => handleChange('venue', e.target.value)}
                placeholder="e.g. APJ Abdul Kalam Auditorium"
                required
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              Registration Fee (₹)
            </label>
            <div className="relative">
              <IndianRupee size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="number"
                value={formData.registrationFee}
                onChange={(e) => handleChange('registrationFee', Number(e.target.value))}
                placeholder="499"
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
              />
            </div>
          </div>
        </div>

        {/* Timeline Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              Start Date & Time
            </label>
            <input
              type="datetime-local"
              value={formData.startDate}
              onChange={(e) => handleChange('startDate', e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              End Date & Time
            </label>
            <input
              type="datetime-local"
              value={formData.endDate}
              onChange={(e) => handleChange('endDate', e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              Registration Deadline
            </label>
            <input
              type="datetime-local"
              value={formData.registrationEndDate}
              onChange={(e) => handleChange('registrationEndDate', e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
            />
          </div>
        </div>

        {/* Team Members Range */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              Min Team Size
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={formData.minParticipants}
              onChange={(e) => handleChange('minParticipants', Number(e.target.value))}
              className="w-full px-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              Max Team Size
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={formData.maxParticipants}
              onChange={(e) => handleChange('maxParticipants', Number(e.target.value))}
              className="w-full px-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
            />
          </div>
        </div>

        {/* Description & Rules */}
        <div>
          <label className="block text-xs font-bold text-[#111827] mb-1">
            Short Description
          </label>
          <textarea
            rows="2"
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Brief overview of the challenge..."
            className="w-full px-3 py-2 text-xs bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#111827] mb-1">
            Official Rules & Guidelines (Vectorized in Qdrant)
          </label>
          <textarea
            rows="3"
            value={formData.rules}
            onChange={(e) => handleChange('rules', e.target.value)}
            className="w-full px-3 py-2 text-xs font-mono bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
          />
        </div>

        {/* Actions */}
        <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
          <span className="text-[11px] text-[#6B7280]">
            Generates Qdrant collection point automatically
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#6B7280]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 text-xs font-bold rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white flex items-center gap-1.5 shadow-orange-glow transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Publishing Event...' : 'Publish Event'}
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
