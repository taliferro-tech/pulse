/**
 * Microsoft Ads (Bing) UET tag for paid-report pulses whose owner runs Bing
 * ads to them (paidReport.microsoftUetId, set on the Firestore doc only; the
 * backend sends digits or nothing). Same rules as meta-pixel.ts: pulses
 * without one load nothing, off on localhost and in previews.
 *
 * Events: page load on the take and report pages, `survey_complete` when
 * someone finishes on the paid path, `pulse_referred` on the free referral
 * path, `begin_checkout` on Unlock. `purchase` fires on the owner's own
 * thank-you page (successUrl). Conversion goals in Microsoft Ads match on
 * these event actions.
 */
type UetQueue = unknown[] & { push: ( ...args: unknown[] ) => number; };
type UetWindow = Window & { uetq?: UetQueue; UET?: new ( o: Record<string, unknown> ) => UetQueue & { push: ( ...a: unknown[] ) => number; }; };

const TAG_ID = /^\d{6,20}$/;
let startedId = '';

function isLocal (): boolean {
  const host = location.hostname;
  return host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host === '[::1]';
}

/** Loads bat.js once (it records the page load itself). False when there's no tag to use. */
export function startMicrosoftUet ( tagId: string | null | undefined ): boolean {
  const id = String( tagId || '' ).trim();
  if ( !TAG_ID.test( id ) || typeof window === 'undefined' || isLocal() ) return false;
  if ( startedId ) return startedId === id;
  try {
    const w = window as UetWindow;
    // Microsoft's standard loader: queue in uetq until bat.js swaps in the real tag.
    w.uetq = w.uetq || ( [] as unknown as UetQueue );
    const script = document.createElement( 'script' );
    script.async = true;
    script.src = 'https://bat.bing.com/bat.js';
    script.onload = () => {
      if ( !w.UET ) return;
      const tag = new w.UET( { ti: id, enableAutoSpaTracking: true, q: w.uetq } );
      w.uetq = tag as unknown as UetQueue;
      tag.push( 'pageLoad' );
    };
    document.head.appendChild( script );
    startedId = id;
    return true;
  } catch {
    return false;
  }
}

/** A custom event action (survey_complete, begin_checkout). */
export function trackMicrosoftUet ( tagId: string | null | undefined, action: string, params: Record<string, unknown> = {} ): void {
  if ( !startMicrosoftUet( tagId ) ) return;
  try {
    ( window as UetWindow ).uetq!.push( 'event', action, params );
  } catch { }
}
