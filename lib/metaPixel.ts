// Meta Pixel for polidori.dev. Loaded only after the visitor accepts marketing
// cookies (see components/CookieConsent.tsx). The ID is public by design.
export const META_PIXEL_ID = "1676264184158433";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

export function loadMetaPixel() {
  if (typeof window === "undefined" || window.fbq) return;

  // Same queue stub as Meta's official base code, so calls made before
  // fbevents.js finishes loading are replayed once it arrives.
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;

  const script = document.createElement("script");
  script.id = "meta-pixel-script";
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  fbq("init", META_PIXEL_ID);
  // Later client-side navigations are tracked by the pixel itself via history changes.
  fbq("track", "PageView");
}

/** Sends a standard event if the pixel is loaded (i.e. marketing consent was given). */
export function trackMetaEvent(event: string, params?: Record<string, unknown>) {
  window.fbq?.("track", event, params);
}
