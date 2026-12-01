export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...params,
      });
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  } catch (_) {
    // Non-blocking analytics failure guard
  }
}

export function trackLead(source, label = '') {
  trackEvent('generate_lead', {
    event_category: 'lead_capture',
    lead_source: source,
    event_label: label || source,
    currency: 'INR',
  });
}
