/**
 * In-memory store for system metrics pushed via webhook.
 * Module-level state persists for the lifetime of the Next.js server process.
 * Fine for a single-instance deployment (local dev, VPS).
 */

export interface SystemMetrics {
  cpu: number;      // percentage 0–100
  ram: number;      // percentage 0–100
  ramUsedGb: number;
  ramTotalGb: number;
  updatedAt: string; // ISO timestamp
}

// Default values shown before first webhook ping
const DEFAULT: SystemMetrics = {
  cpu: 0,
  ram: 0,
  ramUsedGb: 0,
  ramTotalGb: 0,
  updatedAt: new Date().toISOString(),
};

// Singleton — shared across all requests in the same process
let current: SystemMetrics = { ...DEFAULT };

export function setMetrics(m: Partial<Omit<SystemMetrics, "updatedAt">>) {
  current = {
    ...current,
    ...m,
    updatedAt: new Date().toISOString(),
  };
}

export function getMetrics(): SystemMetrics {
  return current;
}
