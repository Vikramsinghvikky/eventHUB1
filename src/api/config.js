// EventHub API & Environment Configuration

export const DEFAULT_CONFIG = {
  coreApiBaseUrl: 'http://localhost:8000/api/v1',
  aiApiBaseUrl: 'http://localhost:8001/api',
  token: 'eh_live_sec_99482f7d1b38e4a0',
  mode: 'hybrid', // 'live' (strict backend), 'hybrid' (tries live, falls back gracefully), 'mock' (pure simulation)
  mockDelayMs: 250,
};

const STORAGE_KEY = 'eventhub_app_config_v1';

export function getStoredConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.warn('Failed to parse stored config:', e);
  }
  return { ...DEFAULT_CONFIG };
}

export function saveStoredConfig(newConfig) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newConfig));
  } catch (e) {
    console.error('Failed to save config:', e);
  }
}
