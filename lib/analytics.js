export function track(event, params = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  }
}

const fired = new Set(); // fallback if sessionStorage is blocked

export function trackOnce(event, params = {}) {
  const key = `rv-${event}-${params.tool || ''}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch {
    if (fired.has(key)) return;
    fired.add(key);
  }
  track(event, params);
}