/**
 * PostHog behind the cookie banner. Until the visitor accepts, the library is not even
 * downloaded and no request leaves the browser. The choice lives in localStorage and can be
 * changed from the footer (CONSENT_EVENT reopens the banner).
 */
import type { PostHog } from 'posthog-js';

type Consent = 'granted' | 'denied';

const KEY = import.meta.env.VITE_POSTHOG_KEY as string | undefined;
const HOST = (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || 'https://us.i.posthog.com';
const STORAGE = 'starapps.consent';

/** Only the published build measures; `VITE_POSTHOG_DEV=true` turns it on locally for testing. */
export const analyticsEnabled = !!KEY && (import.meta.env.PROD || import.meta.env.VITE_POSTHOG_DEV === 'true');
export const CONSENT_EVENT = 'starapps:cookie-preferences';

let ph: PostHog | null = null;
let loading: Promise<PostHog | null> | null = null;
let queue: Array<[string, Record<string, unknown> | undefined]> = [];

export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(STORAGE);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

function load(): Promise<PostHog | null> {
  if (!analyticsEnabled) return Promise.resolve(null);
  loading ??= import('posthog-js')
    .then(({ default: posthog }) => {
      posthog.init(KEY!, {
        api_host: HOST,
        person_profiles: 'identified_only',
        capture_pageview: false, // Layout sends one per route change (wouter doesn't reload the page)
        capture_pageleave: true,
        session_recording: { maskAllInputs: true },
      });
      ph = posthog;
      queue.forEach(([event, props]) => posthog.capture(event, props));
      queue = [];
      return posthog;
    })
    .catch(() => null);
  return loading;
}

export function track(event: string, props?: Record<string, unknown>) {
  if (!analyticsEnabled || getConsent() !== 'granted') return;
  if (ph) ph.capture(event, props);
  else queue.push([event, props]);
}

export const pageview = () => track('$pageview');

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(STORAGE, value);
  } catch {
    /* private mode: the choice lasts this visit */
  }
  if (value === 'granted') {
    load().then((p) => {
      if (p?.has_opted_out_capturing()) {
        p.opt_in_capturing();
        p.startSessionRecording();
      }
    });
    pageview();
  } else if (ph) {
    ph.stopSessionRecording();
    ph.opt_out_capturing();
    ph.reset();
  }
}

/** Named events for the clicks that matter, with one listener for the whole site. */
function onClick(e: MouseEvent) {
  const link = (e.target as Element | null)?.closest?.('a');
  const href = link?.getAttribute('href') || '';
  const from = window.location.pathname;
  if (href.includes('wa.me/')) track('whatsapp_click', { from });
  else if (href.includes('service=diagnostico')) track('cta_diagnostic_click', { from, label: link?.textContent?.trim().slice(0, 60) });
}

export function initAnalytics() {
  if (!analyticsEnabled) return;
  if (getConsent() === 'granted') load();
  document.addEventListener('click', onClick, true);
}
