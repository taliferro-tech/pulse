import { GET_THE_APP_PRODUCTS, appStoreUrl, isLiveOnAppStore } from '@taliferro/ui/platform/get-the-app.model';

/** TestFlight public link for the Early Adopters group (used until the App Store listing is live). */
export const PULSE_TESTFLIGHT_URL = 'https://testflight.apple.com/join/EG18edbX';

export interface IosAppLink {
  live: boolean;
  href: string;
}

/** Before Apple's lookup answers (and in prerendered HTML) the TestFlight link is used. */
export const IOS_APP_LINK_PENDING: IosAppLink = { live: false, href: PULSE_TESTFLIGHT_URL };

/**
 * The App Store listing for 16Ahead Pulse once Apple's public lookup finds it,
 * TestFlight until then, the same check /pricing uses. No code change is needed
 * when the listing goes live.
 */
export async function pulseIosAppLink (): Promise<IosAppLink> {
  const product = GET_THE_APP_PRODUCTS.pulse;
  return ( await isLiveOnAppStore( product ) ) ?
    { live: true, href: appStoreUrl( product ) } :
    IOS_APP_LINK_PENDING;
}
