import mixpanel from 'mixpanel-browser'

/**
 * Shared persistence note:
 * Both this instance and the GTM-loaded window.mixpanel use VITE_MIXPANEL_TOKEN
 * and default to cookie persistence. They share the same `mp_<token>_mixpanel` cookie
 * and therefore the same distinct_id — no extra wiring needed.
 */
let mixpanelFlags

export function initMixpanel() {
  mixpanelFlags = mixpanel.init(import.meta.env.VITE_MIXPANEL_TOKEN, { flags: true }, 'flags')
  window.mixpanel_flags = mixpanelFlags
}

export { mixpanelFlags }
