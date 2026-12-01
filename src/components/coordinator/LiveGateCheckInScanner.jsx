import React, { useState } from 'react';
import {
  QrCode,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Users,
  DoorOpen,
  RefreshCw,
  Search,
  Scan,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { eventHubApi } from '../../api/client';
import StatusBadge from '../common/StatusBadge';

export default function LiveGateCheckInScanner({
  events,
  teams,
  onCheckInCompleted
}) {
  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id || '');
  const [gateName, setGateName] = useState('Gate Alpha (North)');
  const [qrPayload, setQrPayload] = useState('QR_EVT_HACK_TEAM_CK_8821');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [recentScans, setRecentScans] = useState([
    {
      id: 1,
      teamName: 'CyberKnights',
      members: 4,
      gate: 'Gate Alpha (North)',
      time: '08:42:15',
      status: 'VERIFIED',
      latency: '1.4ms'
    },
    {
      id: 2,
      teamName: 'NeuralVortex',
      members: 3,
      gate: 'Gate Beta (East)',
      time: '08:55:10',
      status: 'VERIFIED',
      latency: '2.1ms'
    }
  ]);

  const activeEvent = events.find((e) => e.id === selectedEventId) || events[0];

  const handleExecuteScan = async (payloadToUse = qrPayload) => {
    if (!payloadToUse.trim() || isScanning) return;
    setIsScanning(true);
    setScanResult(null);

    try {
      const res = await eventHubApi.checkInTeam({
        eventId: selectedEventId,
        qrPayload: payloadToUse,
        gateName
      });

      setScanResult(res.data);

      if (res.data.status === 'SUCCESS') {
        const newLog = {
          id: Date.now(),
          teamName: res.data.team?.teamName || 'Unknown Team',
          members: res.data.team?.membersCount || 4,
          gate: gateName,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          status: 'VERIFIED',
          latency: res.data.redisLatency || '1.8ms'
        };
        setRecentScans((prev) => [newLog, ...prev]);
        if (onCheckInCompleted) onCheckInCompleted();
      }
    } catch (err) {
      setScanResult({
        status: 'ERROR',
        message: err.message || 'Check-in request failed.',
        redisLatency: '1.2ms'
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-snow space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F3F4F6]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-[#111827]">
              Live Entrance Gate & Turnstile Scanner
            </h3>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]">
              <Zap size={11} className="text-[#10B981] fill-current" />
              Redis sub-3ms Cache
            </span>
          </div>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Atomic lock on student team admissions via <code>POST /api/v1/teams/check-in</code>
          </p>
        </div>

        {/* Turnstile / Gate Selector */}
        <div className="flex items-center gap-2">
          <select
            value={gateName}
            onChange={(e) => setGateName(e.target.value)}
            className="text-xs font-semibold px-3 py-1.5 bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
          >
            <option value="Gate Alpha (North)">Gate Alpha (North)</option>
            <option value="Gate Beta (East)">Gate Beta (East)</option>
            <option value="Gate Gamma (West)">Gate Gamma (West)</option>
            <option value="VIP Turnstile">VIP Turnstile</option>
          </select>
        </div>
      </div>

      {/* Main Scanner Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive QR Scanner Simulator */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB]">
          {/* Animated Viewport */}
          <div className="relative w-56 h-56 bg-white rounded-2xl border-2 border-dashed border-[#FF6B00]/60 p-4 flex flex-col items-center justify-center shadow-snow overflow-hidden">
            {/* Corner Targeting Brackets */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#FF6B00]" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#FF6B00]" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#FF6B00]" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#FF6B00]" />

            {/* Scanning Laser Line */}
            <div className="absolute inset-x-2 h-0.5 bg-[#FF6B00] shadow-orange-glow animate-scan pointer-events-none" />

            <QrCode size={130} className="text-[#111827] opacity-85" />
            <span className="text-[10px] font-mono text-[#6B7280] mt-2">
              Align Pass QR Code
            </span>
          </div>

          <div className="mt-4 text-center">
            <span className="text-xs font-bold text-[#111827] flex items-center justify-center gap-1.5">
              <DoorOpen size={14} className="text-[#FF6B00]" />
              {gateName} Active
            </span>
            <p className="text-[11px] text-[#6B7280] mt-0.5">
              Ready for optical optical reader or direct payload dispatch
            </p>
          </div>
        </div>

        {/* Right: Payload Dispatch & Test Roster */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#111827] mb-1">
              QR Code Payload or Team Barcode
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={qrPayload}
                onChange={(e) => setQrPayload(e.target.value)}
                placeholder="QR_EVT_HACK_TEAM_CK_8821"
                className="flex-1 px-3 py-2 text-xs font-mono bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
              />
              <button
                type="button"
                onClick={() => handleExecuteScan(qrPayload)}
                disabled={isScanning}
                className="px-5 py-2 rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-orange-glow flex items-center gap-1.5 disabled:opacity-50"
              >
                {isScanning ? (
                  <RefreshCw size={14} className="animate-spin" />
                ) : (
                  <Scan size={14} />
                )}
                <span>Scan QR</span>
              </button>
            </div>
          </div>

          {/* Quick Team Selection Chips */}
          <div>
            <div className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider mb-2">
              Simulate Active Registered Teams:
            </div>
            <div className="flex flex-wrap gap-2">
              {teams.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setQrPayload(t.qrCode);
                    handleExecuteScan(t.qrCode);
                  }}
                  className={`text-xs px-2.5 py-1.5 rounded-xl border transition-all text-left flex items-center gap-2 ${
                    t.checkedIn
                      ? 'bg-[#F8F9FA] border-[#E5E7EB] text-[#6B7280]'
                      : 'bg-[#FFF7ED] border-[#FFEDD5] text-[#C2410C] hover:bg-[#FFEDD5]'
                  }`}
                >
                  <span className="font-bold">{t.teamName}</span>
                  <span className="font-mono text-[10px] opacity-75">({t.teamId})</span>
                  {t.checkedIn && (
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-gray-200 text-gray-700">
                      Inside
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Real-time Scan Result Card */}
          {scanResult && (
            <div
              className={`p-4 rounded-2xl border text-xs animate-in fade-in-50 ${
                scanResult.status === 'SUCCESS'
                  ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                  : scanResult.status === 'ALREADY_CHECKED_IN'
                  ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
                  : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  {scanResult.status === 'SUCCESS' ? (
                    <CheckCircle2 size={18} className="text-[#10B981] flex-shrink-0 mt-0.5" />
                  ) : scanResult.status === 'ALREADY_CHECKED_IN' ? (
                    <AlertTriangle size={18} className="text-[#F59E0B] flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle size={18} className="text-[#EF4444] flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="font-bold text-sm">
                      {scanResult.status === 'SUCCESS'
                        ? 'PASS VERIFIED — ADMIT TEAM'
                        : scanResult.status === 'ALREADY_CHECKED_IN'
                        ? 'DUPLICATE CHECK-IN ATTEMPT'
                        : 'ACCESS DENIED'}
                    </div>
                    <div className="mt-0.5">{scanResult.message}</div>
                    {scanResult.team && (
                      <div className="mt-2 flex items-center gap-3 text-[11px] font-semibold">
                        <span>Members: {scanResult.team.membersCount}</span>
                        <span>Leader: {scanResult.team.leaderName}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-right flex-shrink-0 font-mono">
                  <div className="text-[10px] uppercase font-bold opacity-75">Redis Speed</div>
                  <div className="text-sm font-extrabold">{scanResult.redisLatency || '1.4ms'}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Live Turnstile Feed Table */}
      <div className="pt-4 border-t border-[#F3F4F6]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider flex items-center gap-1.5">
            <Clock size={12} className="text-[#FF6B00]" />
            Live Turnstile Activity Stream
          </span>
          <span className="text-[11px] font-mono text-[#10B981] font-semibold">
            Realtime Socket Active
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#F3F4F6] text-[#9CA3AF] text-[10px] uppercase font-bold tracking-wider">
                <th className="pb-2">Team Name</th>
                <th className="pb-2">Turnstile Gate</th>
                <th className="pb-2">Admitted Count</th>
                <th className="pb-2">Scan Latency</th>
                <th className="pb-2 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {recentScans.map((s) => (
                <tr key={s.id} className="hover:bg-[#F8F9FA]/80">
                  <td className="py-2.5 font-bold text-[#111827]">
                    {s.teamName}
                  </td>
                  <td className="py-2.5 text-[#6B7280]">
                    {s.gate}
                  </td>
                  <td className="py-2.5 font-semibold text-[#111827]">
                    {s.members} Participants
                  </td>
                  <td className="py-2.5">
                    <span className="font-mono text-[10px] text-[#10B981] bg-[#ECFDF5] px-1.5 py-0.5 rounded border border-[#A7F3D0]/60 font-bold">
                      {s.latency}
                    </span>
                  </td>
                  <td className="py-2.5 text-right font-mono text-[11px] text-[#9CA3AF]">
                    {s.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
