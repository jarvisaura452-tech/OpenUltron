/**
 * Encrypted storage bridge for Android: keeps AI keys and the PC pairing key in
 * Android Keystore (AES-256-GCM via BrainPlugin.kt) instead of plain text in
 * localStorage, while keeping synchronous reads via an in-memory cache hydrated
 * at startup.
 *
 * Security rules:
 *  - Secrets are NEVER written to localStorage, on any platform.
 *  - If Android Keystore is unavailable, the app refuses to save the key and
 *    reports a clear error (`getVaultError()`), which the UI shows as a banner.
 *  - Legacy plaintext secrets found in localStorage are removed immediately.
 */
import { invoke } from '@tauri-apps/api/core';

export const LINK_STORAGE = 'ultron.phone';
export const PC_KEYS_STORAGE = 'ultron.phone.pckeys';
export const LINK_SECRET_KEYS = ['key', 'nvidia', 'openrouter', 'google', 'claude', 'openai', 'cloudKey'] as const;
export type LinkSecretKey = (typeof LINK_SECRET_KEYS)[number];
export type LinkSecrets = Partial<Record<LinkSecretKey, string>>;

export type VaultPcKeys = {
  nvidia?: string;
  openrouter?: string;
  google?: string;
  claude?: string;
  openai?: string;
  other?: { base: string; key: string; model: string };
  paid_available?: string[];
};

type VaultPayload = {
  linkSecrets?: LinkSecrets;
  pcKeys?: VaultPcKeys;
};

/** Code of the last secure-storage problem. `null` when everything is fine. */
export type VaultError = 'write' | 'migrate' | null;

export const onPhoneApp = (): boolean =>
  typeof window !== 'undefined' &&
  !!(window as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__ &&
  typeof navigator !== 'undefined' &&
  /Android/i.test(navigator.userAgent);

let cache: { linkSecrets: LinkSecrets; pcKeys: VaultPcKeys } = { linkSecrets: {}, pcKeys: {} };
let secretsTouched = false;
let pcKeysTouched = false;
let writeChain: Promise<void> = Promise.resolve();
let lastError: VaultError = null;
const errorListeners = new Set<(err: VaultError) => void>();

/** Android app: secrets live in Keystore (or in memory for this session), never in localStorage. */
export const useVault = (): boolean => onPhoneApp();

export function getVaultError(): VaultError {
  return lastError;
}

export function subscribeVaultError(fn: (err: VaultError) => void): () => void {
  errorListeners.add(fn);
  return () => {
    errorListeners.delete(fn);
  };
}

function setVaultError(err: VaultError): void {
  if (lastError === err) return;
  lastError = err;
  for (const fn of errorListeners) fn(err);
}

function hasAnyValue(o: Record<string, unknown>): boolean {
  return Object.values(o).some((v) => (Array.isArray(v) ? v.length > 0 : !!v));
}

function persistVault(): Promise<void> {
  const empty = !hasAnyValue(cache.linkSecrets) && !hasAnyValue(cache.pcKeys);
  const data = empty ? '' : JSON.stringify(cache);
  const next = writeChain
    .catch(() => undefined)
    .then(() => invoke('plugin:ultronbrain|vaultset', { data }).then(() => undefined));
  writeChain = next.catch(() => undefined);
  return next;
}

function safeParse<T extends object>(raw: string | null): Partial<T> {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Partial<T>) : {};
  } catch {
    return {};
  }
}

function readStorage(key: string): string | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

function removeStorage(key: string): void {
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

/**
 * Hydrate the in-memory cache from Android Keystore and remove any legacy
 * plaintext keys from localStorage. On other platforms, only the cleanup runs.
 */
export async function hydrateVault(): Promise<void> {
  const phone = onPhoneApp();
  let fromVault: VaultPayload = {};
  if (phone) {
    try {
      const res = await invoke<{ data?: string }>('plugin:ultronbrain|vaultget');
      fromVault = safeParse<VaultPayload>(res?.data ?? '');
    } catch {
      fromVault = {};
    }
  }

  const legacyLinkRaw = safeParse<Record<string, unknown>>(readStorage(LINK_STORAGE));
  const legacyLinkSecrets: LinkSecrets = {};
  let hasLegacyLinkSecrets = false;
  for (const k of LINK_SECRET_KEYS) {
    const val = legacyLinkRaw[k];
    if (typeof val === 'string' && val) {
      legacyLinkSecrets[k] = val;
      hasLegacyLinkSecrets = true;
    }
    delete legacyLinkRaw[k];
  }
  const rawPc = readStorage(PC_KEYS_STORAGE);
  const legacyPcKeys = rawPc ? (safeParse<VaultPcKeys>(rawPc) as VaultPcKeys) : {};
  const hasLegacyPcKeys = !!rawPc && hasAnyValue(legacyPcKeys);

  // Always strip legacy plaintext secrets from localStorage, even if Keystore fails.
  if (ha