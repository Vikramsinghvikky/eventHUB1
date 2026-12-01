import React, { useState } from 'react';
import Modal from './Modal';
import { getStoredConfig, saveStoredConfig, DEFAULT_CONFIG } from '../../api/config';
import { Server, Database, Key, Sparkles, Check, RefreshCw, AlertTriangle } from 'lucide-react';
import { eventHubApi } from '../../api/client';

export default function ApiConfigModal({ isOpen, onClose, onConfigSaved }) {
  const [config, setConfig] = useState(getStoredConfig());
  const [testResult, setTestResult] = useState(null);
  const [testing, setTesting] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    saveStoredConfig(config);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
    if (onConfigSaved) onConfigSaved(config);
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await eventHubApi.getHealth();
      setTestResult({
        success: true,
        source: res.source,
        latencyMs: res.latencyMs,
        data: res.data
      });
    } catch (err) {
      setTestResult({
        success: false,
        error: err.message
      });
    } finally {
      setTesting(false);
    }
  };

  const handleReset = () => {
    setConfig({ ...DEFAULT_CONFIG });
    saveStoredConfig(DEFAULT_CONFIG);
    if (onConfigSaved) onConfigSaved(DEFAULT_CONFIG);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="API Endpoints & Integration Settings"
      subtitle="Configure connection to EventHub Core (:8000) and AI Microservice (:8001)"
      maxWidth="max-w-xl"
    >
      <div className="space-y-4">
        {/* Operation Mode */}
        <div>
          <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-2">
            Execution Mode
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'hybrid', label: 'Hybrid (Smart)', desc: 'Live first, falls back if offline' },
              { id: 'live', label: 'Strict Live', desc: 'Direct calls to ports :8000 & :8001' },
              { id: 'mock', label: 'Demo Mock', desc: 'In-browser simulation' },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setConfig({ ...config, mode: mode.id })}
                className={`p-3 rounded-xl border text-left transition-all ${
                  config.mode === mode.id
                    ? 'border-[#FF6B00] bg-[#FFF7ED] text-[#FF6B00] ring-1 ring-[#FF6B00]'
                    : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-[#F9FAFB]'
                }`}
              >
                <div className="text-xs font-bold">{mode.label}</div>
                <div className="text-[10px] mt-0.5 text-inherit opacity-80 leading-tight">
                  {mode.desc}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Core API Endpoint */}
        <div>
          <label className="block text-xs font-bold text-[#111827] mb-1">
            Core Backend Base URL (Port 8000)
          </label>
          <div className="relative">
            <Server size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="text"
              value={config.coreApiBaseUrl}
              onChange={(e) => setConfig({ ...config, coreApiBaseUrl: e.target.value })}
              placeholder="http://localhost:8000/api/v1"
              className="w-full pl-10 pr-3 py-2 text-xs font-mono bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
            />
          </div>
          <p className="text-[11px] text-[#6B7280] mt-1">
            Handles events, teams, coordinators, check-in turnstiles, and food scans.
          </p>
        </div>

        {/* AI Microservice Endpoint */}
        <div>
          <label className="block text-xs font-bold text-[#111827] mb-1">
            AI & Vector Microservice URL (Port 8001)
          </label>
          <div className="relative">
            <Sparkles size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="text"
              value={config.aiApiBaseUrl}
              onChange={(e) => setConfig({ ...config, aiApiBaseUrl: e.target.value })}
              placeholder="http://localhost:8001/api"
              className="w-full pl-10 pr-3 py-2 text-xs font-mono bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
            />
          </div>
          <p className="text-[11px] text-[#6B7280] mt-1">
            Pings <code>/health</code>, Qdrant vectors, and LangGraph agent graphs.
          </p>
        </div>

        {/* Auth Bearer Token */}
        <div>
          <label className="block text-xs font-bold text-[#111827] mb-1">
            Authorization Bearer Token
          </label>
          <div className="relative">
            <Key size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="text"
              value={config.token}
              onChange={(e) => setConfig({ ...config, token: e.target.value })}
              placeholder="Bearer {{token}}"
              className="w-full pl-10 pr-3 py-2 text-xs font-mono bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
            />
          </div>
        </div>

        {/* Test Result Banner */}
        {testResult && (
          <div
            className={`p-3 rounded-xl border text-xs ${
              testResult.success
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
            }`}
          >
            {testResult.success ? (
              <div className="flex items-center justify-between">
                <span>
                  🟢 Connection Verified ({testResult.source.toUpperCase()} mode, {testResult.latencyMs}ms)
                </span>
                <span className="font-mono text-[11px]">
                  Redis: {testResult.data?.services?.redisCluster?.status || 'OK'}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <AlertTriangle size={15} />
                <span>Connection failed: {testResult.error}</span>
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-[#6B7280] hover:text-[#111827] font-semibold underline underline-offset-2"
          >
            Reset to Defaults
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTestConnection}
              disabled={testing}
              className="px-3.5 py-2 text-xs font-bold rounded-xl border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F9FAFB] flex items-center gap-1.5 transition-all shadow-snow"
            >
              <RefreshCw size={14} className={testing ? 'animate-spin' : ''} />
              Ping /health
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 text-xs font-bold rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white flex items-center gap-1.5 transition-all shadow-orange-glow"
            >
              {savedSuccess ? (
                <>
                  <Check size={14} /> Saved!
                </>
              ) : (
                'Save Config'
              )}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
