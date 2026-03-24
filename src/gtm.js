export function initGTM() {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ mixpanel_token: import.meta.env.VITE_MIXPANEL_TOKEN });
}

export function trackEvent(event, properties = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...properties });
}
