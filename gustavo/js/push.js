const VAPID_PUBLIC_KEY = 'BKvZnfl8HtlprTR9QEraTVPgUOLy2Di3azl-hkzmDfTG60c0ssQgVvfbJFWLb8MfqpY9rvNfws_WEg61aHQaA_8';

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export async function ensureServiceWorker() {
  if (!('serviceWorker' in navigator)) return null;
  await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
  return navigator.serviceWorker.ready;
}

export function registerAutoUpdateSW() {
  if (!('serviceWorker' in navigator)) return;

  let refreshing = false;
  const hadController = Boolean(navigator.serviceWorker.controller);

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || refreshing) return;
    refreshing = true;
    window.location.reload();
  });

  const registerAndCheck = () => {
    navigator.serviceWorker
      .register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => {
        reg.update().catch(() => {});
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            reg.update().catch(() => {});
          }
        });
      })
      .catch(() => {});
  };

  if (document.readyState === 'complete') {
    registerAndCheck();
  } else {
    window.addEventListener('load', registerAndCheck);
  }
}

export async function getPushStatus() {
  const supported =
    'serviceWorker' in navigator &&
    'PushManager' in window &&
    'Notification' in window;

  if (!supported) {
    return { supported: false, permission: 'unsupported', subscription: null };
  }

  const registration = await ensureServiceWorker();
  const subscription = registration
    ? await registration.pushManager.getSubscription()
    : null;

  return {
    supported: true,
    permission: Notification.permission,
    subscription
  };
}

export async function subscribeToPush() {
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') {
    throw new Error('Permissão de notificação negada no navegador.');
  }

  const registration = await ensureServiceWorker();
  if (!registration) {
    throw new Error('Service Worker indisponível.');
  }

  let subscription = await registration.pushManager.getSubscription();
  if (!subscription) {
    subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
    });
  }

  await registration.showNotification('Mundo do Gustavo ⚓', {
    body: 'Notificações ativadas neste aparelho! 🚀',
    icon: './icons/icon-192.png',
    badge: './icons/icon-192.png',
    tag: 'mundo-do-gustavo-ativacao'
  });

  return subscription.toJSON();
}

export async function unsubscribeFromPush() {
  const registration = await ensureServiceWorker();
  if (!registration) return false;
  const subscription = await registration.pushManager.getSubscription();
  if (!subscription) return false;
  return subscription.unsubscribe();
}
