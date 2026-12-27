// Acesso direto liberado para o Mundo do Gustavo
const ACCESS_STORAGE_KEY = 'mundo_do_gustavo_device_authorized_v1';

export function isDeviceAuthorized() {
  return true;
}

export function initAccessGate(onUnlock) {
  try {
    localStorage.setItem(ACCESS_STORAGE_KEY, '1');
  } catch {
    // Ignore storage errors
  }
  if (typeof onUnlock === 'function') onUnlock();
}
