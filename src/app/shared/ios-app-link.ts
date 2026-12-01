import { GET_THE_APP_PRODUCTS, GetTheAppProduct, appStoreUrl, isLiveOnAppStore } from '@taliferro/ui/platform/get-the-app.model';

/** TestFlight public link for the Early Adopters group (used until the App Store listing is live). */
export const PULSE_TESTFLIGHT_URL = 'https://testflight.apple.com/join/EG18edbX';

/**
 * 16Ahead Pulse's real App Store id. @taliferro/ui 1.0.2 ships an old id
 * (6815127062); drop this override once the package carries 6837875919.
 */
export const PULSE_PRODUCT: GetTheAppProduct = { ...GET_THE_APP_PRODUCTS.pulse, appleId: '6837875919' };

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
  const product = PULSE_PRODUCT;
  return ( await isLiveOnAppStore( product ) ) ?
    { live: true, href: appStoreUrl( product ) } :
    IOS_APP_LINK_PENDING;
}
