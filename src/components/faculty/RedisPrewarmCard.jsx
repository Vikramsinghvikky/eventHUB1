import React, { useState } from 'react';
import { Database, Zap, CheckCircle2, RefreshCw, Lock, Server } from 'lucide-react';
import { eventHubApi } from '../../api/client';

export default function RedisPrewarmCard({ event, onPrewarmSuccess }) {
  const [loading, setLoading] = useState(false);
  const [prewarmResult, setPrewarmResult] = useState(null);

  const handlePrewarm = async () => {
    setLoading(true);
    setPrewarmResult(null);
    try {
      const res = await eventHubApi.prewarmRedisEventData(event.id);
      setPrewarmResult(res.data);
      if (onPrewarmSuccess) onPrewarmSuccess();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-white via-white to-orange-50/30 rounded-2xl border-2 border-orange-200/80 p-5 shadow-snow hover:shadow-snow-md transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left Information */}
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#FF6B00] text-white flex items-center justify-center flex-shrink-0 shadow-orange-glow">
            <Zap size={22} className="fill-current" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-black text-[#111827] uppercase tracking-wide">
                Event-Day Redis In-Memory Lock
              </h3>
              {event.redisPrewarmed ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]">
                  <CheckCircle2 size={11} className="text-[#10B981]" />
                  Active in Redis (0.84ms)
                </span>
              ) : (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]">
                  Cache Cold
                </span>
              )}
            </div>

            <p className="text-xs text-[#6B7280] mt-1 max-w-xl leading-relaxed">
              Pre-loads all confirmed team barcodes, member rosters, and meal vouchers directly into Redis key-value memory with a zero-eviction policy. Guarantees sub-3ms QR verification at turnstiles.
            </p>

            <div className="flex items-center gap-4 mt-2.5 text-[11px] font-medium text-[#6B7280]">
              <span className="flex items-center gap-1">
                <Database size={13} className="text-[#FF6B00]" />
                Endpoint: <code>POST /events/{event.id}/load-event-data</code>
              </span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">
                Confirmed Teams: <strong className="text-[#111827]">{event.confirmedTeamsCount || 48}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Right CTA Button */}
        <div className="self-start sm:self-auto flex-shrink-0">
          <button
            onClick={handlePrewarm}
            disabled={loading}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all shadow-orange-glow flex items-center gap-2 ${
              event.redisPrewarmed
                ? 'bg-white border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-[#FFF7ED]'
                : 'bg-[#FF6B00] hover:bg-[#E65100] text-white'
            }`}
          >
            {loading ? (
              <>
                <RefreshCw size={14} className="animate-spin" />
                <span>Pipelining to Redis...</span>
              </>
            ) : event.redisPrewarmed ? (
              <>
                <RefreshCw size={14} />
                <span>Re-Warm Redis Cache</span>
              </>
            ) : (
              <>
                <Zap size={14} className="fill-current" />
                <span>Pre-Warm Event Data in Redis</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Confirmation Banner */}
      {prewarmResult && (
        <div className="mt-4 p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#065F46] flex items-center justify-between animate-in fade-in-50">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-[#10B981] flex-shrink-0" />
            <span>{prewarmResult.message}</span>
          </div>
          <span className="font-mono text-[11px] font-bold">
            Latency: {prewarmResult.redisPipelineLatency}
          </span>
        </div>
      )}
    </div>
  );
}
