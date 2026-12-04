// What the owner saved in the admin CMS (/ggs-hair-studio/admin) replaces the bundled jadwal.json and diskon.json
// while the site is open; when nothing is saved or the server cannot be reached, the bundled files stay.
// Copied into the app by patch-diskon.mjs.
import { useSyncExternalStore } from 'react';

type Live = Record<string, unknown>;
const isSchedule = (v: unknown) =>
  typeof v === 'object' && v !== null && Array.isArray((v as { staff?: unknown }).staff) &&
  typeof (v as { stepMinutes?: unknown }).stepMinutes === 'number';

/** The saved value for `key` when it has the right shape, otherwise the bundled one. */
export function pickGgsLive<T>(live: Live, key: 'jadwal' | 'diskon', bundled: T): T {
  const value = live[key];
  if (key === 'diskon') return Array.isArray(value) ? (value as T) : bundled;
  return isSchedule(value) ? (value as T) : bundled;
}

let live: Live = {};
let timer: number | undefined;
const listeners = new Set<() => void>();
const load = () =>
  fetch('/api/ggs/cms')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data && typeof data === 'object') {
        live = data as Live;
        listeners.forEach((l) => l());
      }
    })
    .catch(() => {});
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  if (timer === undefined) {
    void load();
    timer = window.setInterval(load, 60000);
  }
  return () => {
    listeners.delete(listener);
  };
};
const snapshot = () => live;

export function useGgsLive<T>(key: 'jadwal' | 'diskon', bundled: T): T {
  return pickGgsLive(useSyncExternalStore(subscribe, snapshot, snapshot), key, bundled);
}
