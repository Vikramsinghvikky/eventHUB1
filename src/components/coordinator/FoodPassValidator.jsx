import React, { useState } from 'react';
import {
  Utensils,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Coffee,
  Pizza,
  Cookie,
  RefreshCw,
  QrCode,
  Scan
} from 'lucide-react';
import { eventHubApi } from '../../api/client';
import StatusBadge from '../common/StatusBadge';

export default function FoodPassValidator({
  teams,
  events,
  onFoodScanCompleted
}) {
  const [mealSlot, setMealSlot] = useState('lunch');
  const [qrPayload, setQrPayload] = useState('QR_EVT_HACK_TEAM_CK_8821');
  const [scannerName] = useState('Coord-Kiran (Counter 3)');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [mealStats, setMealStats] = useState({
    breakfast: { claimed: 42, total: 48 },
    lunch: { claimed: 38, total: 48 },
    snacks: { claimed: 12, total: 48 }
  });

  const slots = [
    { id: 'breakfast', label: 'Breakfast Slot', time: '08:00 - 10:30 AM', icon: Coffee },
    { id: 'lunch', label: 'Lunch Slot', time: '12:30 - 02:45 PM', icon: Pizza },
    { id: 'snacks', label: 'Evening Snacks', time: '04:30 - 06:00 PM', icon: Cookie },
  ];

  const handleScan = async (payloadToUse = qrPayload) => {
    if (!payloadToUse.trim() || isScanning) return;
    setIsScanning(true);
    setScanResult(null);

    try {
      const res = await eventHubApi.scanFoodPass({
        eventId: 'evt-hack-2026',
        qrPayload: payloadToUse,
        mealSlot,
        scannerName
      });

      setScanResult(res.data);

      if (res.data.success) {
        setMealStats((prev) => ({
          ...prev,
          [mealSlot]: {
            ...prev[mealSlot],
            claimed: prev[mealSlot].claimed + 1
          }
        }));
        if (onFoodScanCompleted) onFoodScanCompleted();
      }
    } catch (err) {
      setScanResult({
        success: false,
        message: err.message || 'Scan error occurred.',
        redisLatency: '1.2ms'
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-snow space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F3F4F6]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-[#111827]">
              Atomic Food Pass & Meal Coupon Validator
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-orange-50 text-[#FF6B00] border border-orange-200">
              Redis Atomic Claim
            </span>
          </div>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Prevent double coupon redemption across food stalls (POST /api/v1/teams/scan-food)
          </p>
        </div>

        <div className="text-xs text-[#6B7280] flex items-center gap-1.5 font-medium">
          <Utensils size={14} className="text-[#FF6B00]" />
          <span>Active Scanner: <strong className="text-[#111827]">{scannerName}</strong></span>
        </div>
      </div>

      {/* Meal Slot Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {slots.map((slot) => {
          const Icon = slot.icon;
          const isSelected = mealSlot === slot.id;
          const stat = mealStats[slot.id];
          const pct = Math.round((stat.claimed / stat.total) * 100);

          return (
            <button
              key={slot.id}
              type="button"
              onClick={() => {
                setMealSlot(slot.id);
                setScanResult(null);
              }}
              className={`p-4 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'border-[#FF6B00] bg-[#FFF7ED] shadow-snow ring-1 ring-[#FF6B00]'
                  : 'border-[#E5E7EB] bg-[#F8F9FA] hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  isSelected ? 'bg-[#FF6B00] text-white shadow-orange-glow' : 'bg-white text-[#6B7280] border border-[#E5E7EB]'
                }`}>
                  <Icon size={16} />
                </span>
                <span className="font-mono text-[11px] font-bold text-[#111827]">
                  {stat.claimed}/{stat.total} claimed
                </span>
              </div>

              <div className="text-xs font-bold text-[#111827]">{slot.label}</div>
              <div className="text-[11px] text-[#6B7280]">{slot.time}</div>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-[#E5E7EB] rounded-full mt-3 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    isSelected ? 'bg-[#FF6B00]' : 'bg-gray-400'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Barcode / QR Input Box */}
      <div className="space-y-3">
        <label className="block text-xs font-bold text-[#111827]">
          Scan Food Pass QR / Barcode
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={qrPayload}
            onChange={(e) => setQrPayload(e.target.value)}
            placeholder="Scan pass barcode..."
            className="flex-1 px-3 py-2 text-xs font-mono bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
          />
          <button
            type="button"
            onClick={() => handleScan(qrPayload)}
            disabled={isScanning}
            className="px-5 py-2 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition-all shadow-snow flex items-center gap-1.5 disabled:opacity-50"
          >
            {isScanning ? (
              <RefreshCw size={14} className="animate-spin" />
            ) : (
              <Scan size={14} />
            )}
            <span>Scan & Redeem</span>
          </button>
        </div>

        {/* Quick Test Teams */}
        <div className="flex items-center gap-2 pt-1 flex-wrap">
          <span className="text-[10px] font-bold uppercase text-[#6B7280]">
            Test Coupon Passes:
          </span>
          {teams.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setQrPayload(t.qrCode);
                handleScan(t.qrCode);
              }}
              className="text-xs px-2.5 py-1 rounded-lg bg-[#F8F9FA] hover:bg-[#FFF7ED] border border-[#E5E7EB] text-[#111827] hover:text-[#FF6B00] transition-colors"
            >
              {t.teamName}
            </button>
          ))}
        </div>
      </div>

      {/* Real-time Redemption Result Card */}
      {scanResult && (
        <div
          className={`p-4 rounded-2xl border text-xs animate-in fade-in-50 ${
            scanResult.success
              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
              : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              {scanResult.success ? (
                <CheckCircle2 size={20} className="text-[#10B981] flex-shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle size={20} className="text-[#EF4444] flex-shrink-0 mt-0.5" />
              )}
              <div>
                <div className="font-bold text-sm uppercase">
                  {scanResult.success
                    ? `Meal Vouchers Issued (${scanResult.tokensIssued || 4} Portions)`
                    : 'Duplicate Food Claim Rejected'}
                </div>
                <div className="mt-1 leading-relaxed">{scanResult.message}</div>
                {scanResult.claimedAt && (
                  <div className="mt-1 font-mono text-[11px] font-semibold text-red-600">
                    Prior claim registered at: {scanResult.claimedAt}
                  </div>
                )}
              </div>
            </div>

            <div className="text-right flex-shrink-0 font-mono">
              <div className="text-[10px] uppercase font-bold opacity-75">Redis Lock</div>
              <div className="text-sm font-extrabold">{scanResult.redisLatency || '1.6ms'}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
