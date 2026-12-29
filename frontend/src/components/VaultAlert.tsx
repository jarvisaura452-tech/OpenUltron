import { useEffect, useState } from 'react';
import { getVaultError, subscribeVaultError, type VaultError } from '../lib/vault';
import { tr } from '../lib/i18n';

/** Clear warning shown when Android secure storage cannot save keys. */
export function VaultAlert() {
  const [err, setErr] = useState<VaultError>(getVaultError());
  useEffect(() => subscribeVaultError(setErr), []);
  if (!err) return null;
  const message =
    err === 'migrate'
      ? tr('Secure storage is unavailable. Old keys in unsecured storage were deleted and remain in memory for this session only.')
      : tr('Secure storage is unavailable. The key was not saved: Ultron never writes keys in plain text. Try again after unlocking the phone.');
  return (
    <div
      role="alert"
      style={{
        position: 'fixed',
        left: 12,
        right: 12,
        top: 12,
        zIndex: 9999,
        padding: '10px 14px',
        borderRadius: 10,
        background: '#7f1d1d',
        color: '#fff',
        fontSize: 14,
        lineHeight: 1.4,
        boxShadow: '0 4px 16px rgba(0,0,0,.35)',
      }}
    >
      {message}
    </div>
  );
}
