// OneTrust keeps #onetrust-consent-sdk and its hidden preference center in the page after consent
// is saved, so only report it while the banner or the preference center is actually on screen.
const isOnScreen = (el: HTMLElement | null): boolean =>
  !!el && el.getClientRects().length > 0 && window.getComputedStyle(el).visibility !== 'hidden';
export const checkForOneTrust = (): boolean =>
  isOnScreen(document.getElementById('onetrust-banner-sdk')) ||
  isOnScreen(document.getElementById('onetrust-pc-sdk'));
export const checkForTranscend = (): boolean =>
  !!document.getElementById('transcend-consent-manager');
// Cookiebot custom templates replace the stock dialog with site-defined markup,
// e.g. #cookiebanner with a #rejectallbutton, and hide it with display: none after consent.
export const getVisibleCookiebotCustomReject = (): HTMLButtonElement | null => {
  const banner = document.getElementById('cookiebanner');
  if (!banner || window.getComputedStyle(banner).display === 'none') return null;
  return banner.querySelector<HTMLButtonElement>('#rejectallbutton');
};
export const checkForCookieBot = (): boolean =>
  !!document.getElementById('CybotCookiebotDialog') ||
  !!document.getElementById('CybotCookiebotDialogBodyButtonDecline') ||
  !!getVisibleCookiebotCustomReject();
export const checkForUserCentrics = (): boolean =>
  !!document.getElementById('usercentrics-root') ||
  !!document.getElementById('usercentrics-cmp-ui');
export const checkForDidomi = (): boolean =>
  !!document.getElementById('didomi-popup') || !!document.getElementById('didomi-host');
export const checkForTrustArc = (): boolean => !!document.getElementById('truste-consent-track');
export const checkForCookieYes = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.cky-consent-container');
export const checkForDrCookie = (): boolean =>
  !!document.getElementById('dr_cookie_banner_container');
export const checkForUCGDPR = (): boolean => !!document.getElementById('uc-gdpr-notification');
export const checkForCC = (): boolean => !!document.getElementById('cc--main');
export const checkForGeneric = (): boolean => !!document.getElementById('gdpr-banner-container');
export const checkForTrustee = (): boolean => !!document.getElementById('truste-consent-track');
export const checkForCmplz = (): boolean =>
  !!document.getElementById('cmplz-cookiebanner-container');
export const checkForACookie = (): boolean => !!document.getElementById('a-cookie--message');
export const checkForSourcepoint = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[id^="sp_message_container"]');
export const checkForQuantcast = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.qc-cmp-ui-container') ||
  !!document.getElementById('qc-cmp2-container');
export const checkForIubenda = (): boolean => !!document.getElementById('iubenda-cs-banner');
export const checkForFides = (): boolean => !!document.getElementById('fides-banner');
export const checkForDelve = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.delve-cookie-banner');
export const checkForNikeCookie = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[data-testid="cookie-modal-root"]');
export const checkForEbayGDPR = (): boolean => !!document.getElementById('gdpr-banner');
export const checkForFreeChoice = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.fc-consent-root');
export const checkForWixCookieBanner = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[data-hook="consent-banner-root"]');
export const checkForYahooGUCE = (): boolean => !!document.getElementById('consent-page');
export const checkForXCookieBanner = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[data-testid="BottomBar"]');
export const checkForCookieBar = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.js-cookiebar');
export const checkForUniConsent = (): boolean => !!document.getElementById('uniccmp');
export const checkForPopupBox = (): boolean =>
  !!document.querySelector<HTMLDivElement>('#popup-box.popup-box');
export const checkForXHCookiesModal = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[data-role="cookies-modal"]');
export const checkForCookieScript = (): boolean =>
  !!document.getElementById('cookiescript_injected');
export const checkForAWSCCC = (): boolean => !!document.getElementById('awsccc-cb-c');
export const checkForSquarespaceCookie = (): boolean =>
  !!document.querySelector<HTMLElement>('.gdpr-cookie-banner');
export const checkForTermly = (): boolean =>
  !!document.getElementById('termly-code-snippet-support');
export const checkForPornhubCookie = (): boolean =>
  !!document.getElementById('globalCookieBanner') || !!document.getElementById('cookieBanner');
export const checkForCookieConsent = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.cc-window');
export const checkForWorkableCookie = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[data-ui="cookie-consent"]');
export const checkForWebToffee = (): boolean => !!document.getElementById('cookie-law-info-bar');
export const checkForBorgerCookie = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.js-cookiebanner');
export const checkForEzoic = (): boolean => !!document.getElementById('ez-cookie-dialog-wrapper');
export const checkForGitBookCookies = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[data-testid="cookies-dialog"]');
export const checkForOneUptimeCookie = (): boolean =>
  !!document.querySelector<HTMLDivElement>('#cookie.cookie-banner');
export const checkForSubstackCookie = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[class*="cookieBanner-"]');
export const checkForAliExpressGDPR = (): boolean =>
  !!document.getElementById('gdpr-new-container');
export const checkForCookieNotice = (): boolean => !!document.getElementById('cookieNotice');
export const checkForKetch = (): boolean => !!document.getElementById('lanyard_root');
export const checkForMdCookieAllow = (): boolean =>
  !!document.getElementById('md_cookie_allow-button-save');
export const checkForTohoCookie = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.js-modalCookie');
export const checkForSnigelCmp = (): boolean => !!document.getElementById('fast-cmp-root');
export const checkForConsentManager = (): boolean =>
  !!document.getElementById('cmpbox') || !!document.getElementById('cmpwrapper');
export const checkForRelyance = (): boolean =>
  !!document.getElementById('relyance-banner-container');
export const checkForOsano = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.osano-cm-window');
export const checkForRaiderCookie = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.cookie-footer--wrapper');
export const checkForHubspotCookie = (): boolean => !!document.getElementById('gdprAlert');
export const checkForMooveGDPR = (): boolean =>
  !!document.getElementById('moove_gdpr_cookie_info_bar');
export const checkForCookieHub = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.ch2-container');
export const checkForHubSpotCookie = (): boolean =>
  !!document.getElementById('hs-eu-cookie-confirmation');
export const checkForConsentPro = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[fs-consent-element="banner"][fs-consent-active]');
export const checkForXHCookiesAnnounce = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[class*="cookiesAnnounce"]');
export const checkForShopifyPrivacy = (): boolean =>
  !!document.getElementById('shopify-pc__banner');
export const checkForMicrosoftWCP = (): boolean =>
  !!document.getElementById('wcpConsentBannerCtrl');
export const checkForMediaFireCookie = (): boolean =>
  !!document.getElementById('cookie-accept-footer');
export const checkForAmazonCookie = (): boolean => !!document.getElementById('sp-cc-wrapper');
export const checkForMudBlazorCC = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.mud-cc-container');
export const checkForGetAdBlockCookie = (): boolean =>
  !!document.getElementById('cookie_notification_banner');
export const checkForSnapcraftCookie = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.cookie-notification-modal');
export const checkForCCConsentBanner = (): boolean =>
  !!document.getElementById('cc-consent-banner');
export const checkForSilktide = (): boolean => !!document.getElementById('silktide-banner');
export const checkForCookieFirst = (): boolean => !!document.getElementById('cookiefirst-root');
export const checkForEUCookieCompliance = (): boolean => !!document.getElementById('sliding-popup');
export const checkForABConsent = (): boolean => !!document.getElementById('__abconsent-cmp');
export const checkForBoschConsent = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.bosch-consent-container');
export const checkForWPPrivacy = (): boolean =>
  !!document.body?.hasAttribute('data-bd-content') &&
  !!document.querySelector<HTMLDivElement>('[role="dialog"][aria-modal="true"]');
// SuccessFactors ships the banner and its modal hidden in the markup and only shows them (with
// style="display: block") once its click handlers are bound, so clicking earlier does nothing.
export const checkForSuccessFactors = (): boolean =>
  isOnScreen(document.querySelector<HTMLDivElement>('.cookiePolicy.cookiemanager')) ||
  isOnScreen(document.getElementById('cookieManagerModal'));
export const checkForPandectes = (): boolean => !!document.getElementById('pandectes-banner');
export const checkForR42 = (): boolean => !!document.getElementById('r42CookieBar');
export const checkForGravito = (): boolean => !!document.getElementById('gravitoCMPRoot');
export const checkForYleConsent = (): boolean =>
  !!document.getElementById('yle-consent-sdk-container');
export const checkForSuptGdpr = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.supt-gdpr-banner');
export const checkForPdf24Consent = (): boolean =>
  !!document.getElementById('consentManagerOverlay');
export const checkForTealiumGDPR = (): boolean => !!document.getElementById('__tealiumGDPRecModal');
export const checkForWestJetCookie = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[class*="CookieAcceptanceBanner-module--banner"]');
export const checkForGovUkCookie = (): boolean =>
  !!document.getElementById('global-cookie-message');
export const checkForAudacityConsent = (): boolean => !!document.getElementById('consent-popup');
const isDisplayed = (el: HTMLElement | null): boolean =>
  !!el && window.getComputedStyle(el).display !== 'none';
export const checkForMkDocsConsent = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[data-md-component="consent"]:not([hidden])');
export const checkForBlitzortungCookie = (): boolean =>
  (!!document.querySelector<HTMLDivElement>('#topdiv > .cookie_div') &&
    isDisplayed(document.getElementById('topdiv'))) ||
  (!!document.querySelector<HTMLDivElement>('#cookie-background > .cookie-div') &&
    isDisplayed(document.getElementById('cookie-background')));
export const checkForCookieInformation = (): boolean =>
  !!document.getElementById('coi-banner-wrapper') &&
  isDisplayed(document.getElementById('coiOverlay'));
export const checkForKlaro = (): boolean =>
  !!document.querySelector<HTMLDivElement>('#klaro-cookie-notice:not(.cookie-notice-hidden)');
export const checkForMSECookie = (): boolean =>
  !!document.querySelector<HTMLDialogElement>('[data-testid="accept-our-cookies-dialog"]');
export const checkForBoltCookies = (): boolean =>
  !!document.querySelector<HTMLDivElement>(
    '[data-section="cookies"][class*="cookies__container__"]'
  );
export const checkForWMRCookie = (): boolean =>
  !!document.querySelector<HTMLDivElement>('#wmr-banner:not(.wmr-hidden)');
export const checkForCivicCookieControl = (): boolean => !!document.getElementById('ccc-notify');
export const checkForGGCookieConsent = (): boolean =>
  !!document.querySelector<HTMLDivElement>(
    'app-gg-cookie-consent-management-banner .consent-banner-container'
  );
export const checkForShopwareCookie = (): boolean =>
  isDisplayed(
    document.querySelector<HTMLDivElement>('.cookie-permission-container[data-cookie-permission]')
  );
export const checkForGallupCookie = (): boolean =>
  !!document.querySelector<HTMLElement>('section[title="Gallup Cookie Banner"]');
// WPConsent renders into an open shadow root and keeps its host after consent is saved,
// so only report it while the banner holder carries the visible class.
export const checkForWPConsent = (): boolean =>
  !!document
    .getElementById('wpconsent-container')
    ?.shadowRoot?.querySelector('#wpconsent-banner-holder.wpconsent-banner-visible');
export const checkForUniorGdpr = (): boolean => isDisplayed(document.getElementById('gdpr-popup'));
export const checkForCCM19 = (): boolean =>
  !!document.querySelector<HTMLDivElement>('#ccm-widget.ccm-show');
// Samsung Semiconductor's EMEA banner stays in the DOM and flips aria-hidden once dismissed.
export const checkForSamsungSemiCookie = (): boolean =>
  isDisplayed(
    document.querySelector<HTMLDivElement>('#cookie_component_emea[aria-hidden="false"]')
  );
export const checkForBBConsent = (): boolean =>
  isDisplayed(document.querySelector<HTMLDivElement>('#bbconsent .cookie-notice'));
export const checkForAnalyticsConsent = (): boolean =>
  !!document.querySelector<HTMLElement>('section.analytics-consent .analytics-consent__actions');
// Wirtualna Polska's consent board uses hashed class names; its aria-label is the stable hook.
export const checkForWPPlansza = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[role="dialog"][aria-label="Plansza informacyjna WP"]');
export const checkForAcrisCookieConsent = (): boolean =>
  !!document.querySelector<HTMLDivElement>('[data-acris-cookie-consent] #ccAcivateModal.show');
// Bosch DOCK privacy settings render inside a web component that carries [visible] while open.
export const checkForBoschDockPrivacy = (): boolean =>
  !!document.querySelector<HTMLElement>('dock-privacy-settings[visible]');
// Clickio keeps #cl-consent in the page and toggles cl-consent-visible on its layers.
export const checkForClickio = (): boolean =>
  !!document.querySelector<HTMLDivElement>('#cl-consent .cl-consent-popup.cl-consent-visible');
// PIE (Just Eat) marks the banner inside its shadow root with isCookieBannerHidden once dismissed.
export const checkForPieCookieBanner = (): boolean =>
  !!document
    .querySelector<HTMLElement>('pie-cookie-banner')
    ?.shadowRoot?.querySelector('[data-test-id="pie-cookie-banner"]:not([iscookiebannerhidden])');
// TLC Direct's custom consent dialog has no reject button; "Customise" exposes per-category
// checkboxes and an "Accept Selection" button.
export const checkForTlcCookieConsent = (): boolean =>
  !!document.querySelector<HTMLButtonElement>('#cookie-consent #cookie-consent-btn-accept-some');
// Kjellmann's storefront banner buttons carry data-consent-action; an inline script adds
// privacy-consent-pending to <html> until a choice is stored.
export const checkForKjellmannConsent = (): boolean =>
  document.documentElement.classList.contains('privacy-consent-pending') &&
  !!document.querySelector<HTMLButtonElement>('button[data-consent-action="reject"]');
// DSSL's Bitrix cookie banner has no reject button; settings expose per-category checkboxes
// and a "save settings" button.
export const checkForDsslCookiesBanner = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.js-cookiesBanner.is-active .js-cookiesConfirm');
// Ensighten privacy banner (e.g. Travelodge) is shown with display: block until a choice is made.
export const checkForEnsighten = (): boolean =>
  isDisplayed(document.getElementById('ensNotifyBanner'));
// Canva's consent dialog uses hashed class names and generated IDs; the dialog role plus its
// cookie-policy link is the stable hook.
export const getCanvaCookieDialog = (): HTMLElement | null => {
  if (!/(^|\.)canva\.com$/.test(window.location.hostname)) return null;
  const link = document.querySelector<HTMLAnchorElement>(
    '[role="dialog"] a[href*="/policies/cookies-policy"]'
  );
  return link?.closest<HTMLElement>('[role="dialog"]') ?? null;
};
export const checkForCanvaCookie = (): boolean => !!getCanvaCookieDialog();
// NordVPN's consent widget stays in the page after a choice is stored, so only report it on screen.
export const checkForNordConsentWidget = (): boolean =>
  isOnScreen(document.getElementById('consent-widget-container')) &&
  !!document.querySelector<HTMLButtonElement>('[data-testid="consent-widget-reject-all"]');
// Trading Wyckoff's inline banner slides in by dropping translate-y-full once its handlers are bound.
export const checkForWyckoffCookieConsent = (): boolean =>
  !!document.querySelector<HTMLButtonElement>(
    '#cookie-consent:not(.translate-y-full) #cookie-reject'
  );
// Fruugo renders its consent prompt as an open <dialog> tagged with data-modal-type.
export const checkForFruugoCookieConsent = (): boolean =>
  !!document.querySelector<HTMLDialogElement>('dialog[data-modal-type="cookie-consent"][open]');
// Magefan Cookie Consent (Magento) opens dialog.mf-cookie-modal-container via showModal().
export const checkForMagefanCookieConsent = (): boolean =>
  !!document.querySelector<HTMLDialogElement>('dialog.mf-cookie-modal-container[open]');
// XTB's cookie bar has no reject button; its settings popup has per-category switches.
export const checkForXtbCookiesBar = (): boolean =>
  isOnScreen(document.querySelector<HTMLDivElement>('#cookieBar.cookies-bar'));
// Swissup GDPR (Magento/Hyvä) bar, shown via Alpine x-show and kept in the page after a choice.
export const checkForSwissupCookieBar = (): boolean =>
  isOnScreen(document.getElementById('cookie-consent-bar')) &&
  !!document.querySelector('#cookie-consent-bar button');
// Glavred's bar only offers an accept button.
export const checkForGlavredCookies = (): boolean =>
  !!document.querySelector<HTMLDivElement>('.cookies > .cookies__container .cookies__agree');
// react-cookie-consent banner (rcc-* button IDs), shown with its decline button enabled.
export const checkForReactCookieConsent = (): boolean =>
  !!document.getElementById('rcc-decline-button');
// meCarreira's banner has no IDs, only its cookie-policy-banner class family.
export const checkForCookiePolicyBanner = (): boolean =>
  isOnScreen(document.querySelector<HTMLDivElement>('.cookie-policy-banner')) &&
  !!document.querySelector('.cookie-policy-banner .cookie-policy-banner-buttons');
// Vileda's Bootstrap consent modal stays in the page (hidden) after a choice.
export const checkForConsentModalCookieSettings = (): boolean =>
  isOnScreen(document.querySelector<HTMLDivElement>('#cookieSettings.consent-modal')) &&
  !!document.getElementById('rejectAllButton');
// Infomaniak's RGPD web component renders its modal inside an open shadow root, and renders
// nothing there once consent is stored.
export const getInfomaniakRgpdModal = (): HTMLElement | null =>
  document
    .querySelector('module-rgpd-component')
    ?.shadowRoot?.querySelector<HTMLElement>('.modal') ?? null;
export const checkForInfomaniakRgpd = (): boolean => !!getInfomaniakRgpdModal();
