import {
  rejectUserCentricsPrimaryFlow,
  rejectUserCentricsSecondaryFlow,
  rejectUserCentricsTertiaryFlow,
} from './userCentrics';
import {
  getCanvaCookieDialog,
  getInfomaniakRgpdModal,
  getVisibleCookiebotCustomReject,
} from '../checks';

export const closeOrRejectOneTrust = () => {
  const rejectButton = document.getElementById('onetrust-reject-all-handler');
  if (rejectButton) {
    rejectButton.click();
    cleanupOneTrustOverlay();
    return true;
  }

  const pcRefuseBtn = document.querySelector<HTMLButtonElement>('.ot-pc-refuse-all-handler');
  if (pcRefuseBtn) {
    pcRefuseBtn.click();
    cleanupOneTrustOverlay();
    return true;
  }

  const pcSdk = document.getElementById('onetrust-pc-sdk');
  const pcVisible = pcSdk && !pcSdk.classList.contains('ot-hide');
  if (pcVisible) {
    const saveBtn = document.querySelector<HTMLButtonElement>('.save-preference-btn-handler');
    if (saveBtn) {
      saveBtn.click();
      cleanupOneTrustOverlay();
      return true;
    }
  }

  const pcBtn = document.getElementById('onetrust-pc-btn-handler');
  if (pcBtn) {
    if (pcBtn.dataset.rcClicked) {
      const consentSDK = document.getElementById('onetrust-consent-sdk');
      if (consentSDK) {
        consentSDK.remove();
        cleanupOneTrustOverlay();
        return true;
      }
    }
    pcBtn.dataset.rcClicked = 'true';
    pcBtn.click();
    return false;
  }

  const consentSDK = document.getElementById('onetrust-consent-sdk');
  if (consentSDK) {
    consentSDK.remove();
    cleanupOneTrustOverlay();
    return true;
  }
  return false;
};

const cleanupOneTrustOverlay = () => {
  const overlay = document.querySelector<HTMLDivElement>('.onetrust-pc-dark-filter');
  if (overlay) {
    overlay.remove();
  }
  document.body.classList.remove('ot-overflow-hidden');
  document.body.style.overflow = '';
};

// transcend is running their popup in a shadow DOM,
// so we cannot reject it and instead opt to remove the element.
export const closeTranscend = () => {
  const popUp = document.getElementById('transcend-consent-manager');
  if (!popUp) {
    return false;
  }
  popUp.remove();
  return true;
};

export const rejectCookieBot = () => {
  const rejectButton = document.getElementById('CybotCookiebotDialogBodyButtonDecline');
  if (rejectButton) {
    if (rejectButton.classList.contains('CybotCookiebotDialogHide')) {
      const allowSelectionBtn = document.getElementById(
        'CybotCookiebotDialogBodyLevelButtonLevelOptinAllowallSelection'
      ) as HTMLButtonElement | null;
      if (allowSelectionBtn && !allowSelectionBtn.classList.contains('CybotCookiebotDialogHide')) {
        uncheckCookiebotNonNecessary();
        allowSelectionBtn.click();
        return true;
      }

      const customizeBtn = document.getElementById('CybotCookiebotDialogBodyLevelButtonCustomize');
      // Some configurations hide Deny, Allow selection and Customize, leaving only "Allow all"
      // (e.g. firearmspolicy.org). Submit the selection with non-necessary categories unchecked;
      // if the dialog is still there on the next tick, remove it instead.
      if (
        allowSelectionBtn &&
        (!customizeBtn || customizeBtn.classList.contains('CybotCookiebotDialogHide'))
      ) {
        if (allowSelectionBtn.dataset.rcClicked) {
          document.getElementById('CybotCookiebotDialog')?.remove();
          document.getElementById('CybotCookiebotDialogBodyUnderlay')?.remove();
          document.body.style.overflow = '';
          return true;
        }
        uncheckCookiebotNonNecessary();
        allowSelectionBtn.dataset.rcClicked = 'true';
        allowSelectionBtn.click();
        return false;
      }

      if (customizeBtn) {
        customizeBtn.click();
        return false;
      }
    }
    rejectButton.click();
    return true;
  }

  // Cookiebot custom template (e.g. victorianplumbing.co.uk)
  const customRejectBtn = getVisibleCookiebotCustomReject();
  if (customRejectBtn) {
    customRejectBtn.click();
    return true;
  }

  const popUp = document.getElementById('CybotCookiebotDialog');

  // DR.dk uses a custom CookieBot wrapper with its own buttons
  const drOverlay = document.getElementById('drcc-overlay');
  if (drOverlay) {
    const submitChosenBtn = drOverlay.querySelector<HTMLButtonElement>('button.submitChosen');
    if (submitChosenBtn) {
      submitChosenBtn.click();
      drOverlay.remove();
      document.body.classList.remove('noscroll');
      document.body.style.overflow = '';
      return true;
    }
  }

  if (popUp) {
    return false;
  }
  return false;
};

const uncheckCookiebotNonNecessary = () => {
  const ids = [
    'CybotCookiebotDialogBodyLevelButtonPreferences',
    'CybotCookiebotDialogBodyLevelButtonStatistics',
    'CybotCookiebotDialogBodyLevelButtonMarketing',
  ];
  ids.forEach(id => {
    const checkbox = document.getElementById(id) as HTMLInputElement | null;
    if (checkbox && checkbox.checked) {
      checkbox.click();
    }
  });
};

// UserCentrics is running their popup in a shadow DOM, that is open
export const rejectUserCentrics = () => {
  let rejected = rejectUserCentricsPrimaryFlow();
  if (rejected) {
    return true;
  }
  rejected = rejectUserCentricsSecondaryFlow();
  if (rejected) {
    return true;
  }
  return rejectUserCentricsTertiaryFlow();
};

export const rejectOrCloseUCGDPR = () => {
  const popup = document.getElementById('uc-gdpr-notification');
  if (!popup) {
    return false;
  }

  const rejectBtn = document.getElementById('uc-reject-gdpr');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }
  popup.remove();
  return true;
};

export const closeOrRejectDidomi = () => {
  const popUp = document.getElementById('didomi-popup');
  if (!popUp) {
    const host = document.getElementById('didomi-host');
    if (!host) {
      return false;
    }
    // The SDK injects an empty #didomi-host before the notice renders; removing it then stops
    // the notice from ever rendering and marks the provider done, so wait for content
    const noticeDisagree = host.querySelector<HTMLElement>(
      '#didomi-notice-disagree-button, .didomi-continue-without-agreeing'
    );
    if (noticeDisagree) {
      noticeDisagree.click();
      return true;
    }
    if (!host.querySelector('#didomi-notice')) {
      return false;
    }
    host.remove();
    return true;
  }

  // First check for the reject span with a button role
  const rejectSpan = popUp.querySelector<HTMLSpanElement>('.didomi-continue-without-agreeing');
  if (rejectSpan) {
    rejectSpan.click();
    return true;
  }
  // Second check for the reject button with a button role
  const rejectButton = popUp.querySelector<HTMLButtonElement>('#didomi-notice-disagree-button');
  if (rejectButton) {
    rejectButton.click();
    return true;
  }

  return false;
};

export const closeOrRejectTrustArc = () => {
  const declineAllBtn = document.getElementById('truste-consent-required');
  if (declineAllBtn) {
    declineAllBtn.click();
    return true;
  }
  const popUp = document.getElementById('truste-consent-track');
  if (popUp) {
    popUp.remove();
    return true;
  }
  return false;
};

export const closeOrRejectCookieYes = () => {
  const rejectButton =
    document.querySelector<HTMLButtonElement>('[data-cky-tag="reject-button"]') ||
    document.querySelector<HTMLButtonElement>('.cky-btn-reject');
  if (rejectButton) {
    rejectButton.click();
    cleanupCookieYesOverlay();
    return true;
  }
  const banner = document.querySelector<HTMLDivElement>('.cky-consent-container');
  if (banner) {
    banner.remove();
    cleanupCookieYesOverlay();
    return true;
  }
  return false;
};

const cleanupCookieYesOverlay = () => {
  const overlay = document.querySelector<HTMLDivElement>('.cky-overlay');
  if (overlay) {
    overlay.remove();
  }
};

export const closeOrRejectDrCookie = () => {
  const rejectbtn = document.getElementById('cc-deny-01');
  if (rejectbtn) {
    rejectbtn.click();
    return true;
  }
  return false;
};

export const closeOrRejectCC = () => {
  const rejectButton = document.getElementById('c-s-bn');
  if (rejectButton) {
    rejectButton.click();
    return true;
  }
  const popUp = document.getElementById('cc--main');
  if (popUp) {
    popUp.remove();
    return true;
  }
  return false;
};

export const closeOrRejectGeneric = () => {
  const rejectBtn = document.querySelector<HTMLButtonElement>(
    '[data-testid="gdpr-banner-decline-button"]'
  );
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }
  const popUp = document.getElementById('gdpr-banner-container');
  if (popUp) {
    popUp.remove();
    return true;
  }
  return false;
};

export const closeOrRejectTrustee = () => {
  const popUp = document.getElementById('truste-consent-track');
  if (popUp) {
    popUp.remove();
    return true;
  }
  return false;
};

export const closeOrRejectCmplz = () => {
  const rejectButton = document.querySelector<HTMLButtonElement>('.cmplz-deny');
  if (rejectButton) {
    rejectButton.click();
    return true;
  }
  const popUp = document.getElementById('cmplz-cookiebanner-container');
  if (popUp) {
    popUp.remove();
    return true;
  }
  return false;
};

export const closeOrRejectACookie = () => {
  const rejectButton = document.getElementById('a-cookie--confirmation-reject');
  if (rejectButton) {
    rejectButton.click();
    return true;
  }

  const popUp = document.querySelector<HTMLDivElement>('.a-cookie');
  if (popUp) {
    popUp.remove();
    return true;
  }
  return false;
};

// Sourcepoint renders consent UI inside a cross-origin iframe,
// so we cannot click buttons and instead remove the container.
export const closeSourcepoint = () => {
  const containers = document.querySelectorAll<HTMLDivElement>('[id^="sp_message_container"]');
  if (containers.length === 0) {
    return false;
  }
  containers.forEach(container => container.remove());
  document.documentElement.classList.remove('sp-message-open');
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectQuantcast = () => {
  // Quantcast CMP v2
  const container = document.getElementById('qc-cmp2-container');
  if (container) {
    const rejectBtn = container.querySelector<HTMLButtonElement>('[class*="reject"]');
    if (rejectBtn) {
      rejectBtn.click();
      return true;
    }

    // Try the disagree button by its stable ID (works across all languages)
    const disagreeBtn = document.getElementById('disagree-btn') as HTMLButtonElement | null;
    if (disagreeBtn) {
      disagreeBtn.click();
      return true;
    }

    // Find the DISAGREE button by text content among secondary buttons
    const secondaryBtns = container.querySelectorAll<HTMLButtonElement>('button[mode="secondary"]');
    let clicked = false;
    secondaryBtns.forEach(btn => {
      if (!clicked) {
        const text = btn.textContent?.trim().toUpperCase();
        if (
          text === 'DISAGREE' ||
          text === 'REJECT ALL' ||
          text === 'DENY' ||
          text === 'DISCORDO' ||
          text === 'REJEITAR TUDO' ||
          text === 'NEM EGYEZEK BELE' ||
          text === 'MINDENT ELUTASÍT' ||
          text === 'ELUTASÍTOM' ||
          text === 'TOUT REFUSER' ||
          text === 'ALLE ABLEHNEN' ||
          text === 'RECHAZAR TODO'
        ) {
          btn.click();
          clicked = true;
        }
      }
    });
    if (clicked) {
      return true;
    }

    // Click "More Options" / "Manage" type secondary button to open detailed view
    if (secondaryBtns.length > 0) {
      secondaryBtns[0].click();
      return false;
    }

    container.remove();
    return true;
  }

  // Quantcast CMP v1
  const v1Container = document.querySelector<HTMLDivElement>('.qc-cmp-ui-container');
  if (v1Container) {
    v1Container.remove();
    return true;
  }

  return false;
};

export const closeOrRejectIubenda = () => {
  const banner = document.getElementById('iubenda-cs-banner');
  if (!banner) {
    return false;
  }

  const rejectBtn = banner.querySelector<HTMLButtonElement>('.iubenda-cs-reject-btn');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  // Adasta wrapper strips .iubenda-cs-reject-btn and replaces it with
  // .adasta-show-second-page. Clicking it opens an overlay that contains
  // the real .iubenda-cs-reject-btn on the next retry pass.
  const adastaBtn = banner.querySelector<HTMLButtonElement>('.adasta-show-second-page');
  if (adastaBtn) {
    adastaBtn.click();
    return false;
  }

  // Check for the Adasta overlay reject button (appears after first click)
  const adastaRejectBtn = document.querySelector<HTMLButtonElement>('.adasta-reject-button');
  if (adastaRejectBtn) {
    adastaRejectBtn.click();
    return true;
  }

  // Mediaset (RTI) wrapper has no reject button; its close button accepts only
  // strictly necessary cookies, which is iubenda's "continue without accepting".
  const closeBtn = banner.querySelector<HTMLButtonElement>('.iubenda-cs-close-btn');
  if (closeBtn) {
    closeBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectFides = () => {
  const banner = document.getElementById('fides-banner');
  if (!banner) {
    return false;
  }

  const rejectBtn = document.getElementById('fides-reject-all-button');
  if (rejectBtn) {
    rejectBtn.click();
    cleanupFidesOverlay();
    return true;
  }

  const bannerContainer = document.getElementById('fides-banner-container');
  if (bannerContainer) {
    bannerContainer.remove();
  } else {
    banner.remove();
  }
  cleanupFidesOverlay();
  return true;
};

const cleanupFidesOverlay = () => {
  const overlay = document.getElementById('fides-overlay');
  if (overlay) {
    overlay.remove();
  }
  document.body.style.overflow = '';
};

export const closeOrRejectDelve = () => {
  const banner = document.querySelector<HTMLDivElement>('.delve-cookie-banner');
  if (!banner) {
    return false;
  }

  const rejectBtn = banner.querySelector<HTMLButtonElement>('button[data-action="reject"]');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectNikeCookie = () => {
  const modal = document.querySelector<HTMLDivElement>('[data-testid="cookie-modal-root"]');
  if (!modal) {
    return false;
  }

  const declineBtn = modal.querySelector<HTMLButtonElement>(
    'button[data-testid="modal-decline-button"]'
  );
  if (declineBtn) {
    declineBtn.click();
    cleanupNikeCookieOverlay();
    return true;
  }

  modal.remove();
  cleanupNikeCookieOverlay();
  return true;
};

const cleanupNikeCookieOverlay = () => {
  const backdrop = document.querySelector<HTMLDivElement>('[data-testid="modal-backdrop"]');
  if (backdrop) {
    backdrop.remove();
  }
  document.body.style.overflow = '';
};

export const closeOrRejectEbayGDPR = () => {
  const banner = document.getElementById('gdpr-banner');
  if (!banner) {
    return false;
  }

  const declineBtn = document.getElementById('gdpr-banner-decline');
  if (declineBtn) {
    declineBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectFreeChoice = () => {
  const root = document.querySelector<HTMLDivElement>('.fc-consent-root');
  if (!root) {
    return false;
  }

  const doNotConsentBtn = root.querySelector<HTMLButtonElement>('.fc-cta-do-not-consent');
  if (doNotConsentBtn) {
    doNotConsentBtn.click();
    cleanupFreeChoice();
    return true;
  }

  const confirmBtn = root.querySelector<HTMLButtonElement>('.fc-confirm-choices');
  if (confirmBtn) {
    confirmBtn.click();
    cleanupFreeChoice();
    return true;
  }

  const manageBtn = root.querySelector<HTMLButtonElement>('.fc-cta-manage-options');
  if (manageBtn) {
    manageBtn.click();
    return false;
  }

  root.remove();
  cleanupFreeChoice();
  return true;
};

const cleanupFreeChoice = () => {
  const overlay = document.querySelector<HTMLDivElement>('.fc-dialog-overlay');
  if (overlay) {
    overlay.remove();
  }
  document.body.style.overflow = '';
};

export const closeOrRejectWixCookieBanner = () => {
  const banner = document.querySelector<HTMLDivElement>('[data-hook="consent-banner-root"]');
  if (!banner) {
    return false;
  }

  const closeBtn = banner.querySelector<HTMLButtonElement>(
    '[data-hook="consent-banner-close-button"]'
  );
  if (closeBtn) {
    closeBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectYahooGUCE = () => {
  const page = document.getElementById('consent-page');
  if (!page) {
    return false;
  }

  const rejectBtn = page.querySelector<HTMLButtonElement>('button[name="reject"]');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  const rejectAllBtn = page.querySelector<HTMLButtonElement>('.reject-all');
  if (rejectAllBtn) {
    rejectAllBtn.click();
    return true;
  }

  page.remove();
  const overlay = document.querySelector<HTMLDivElement>('.consent-overlay');
  if (overlay) {
    overlay.remove();
  }
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectXCookieBanner = () => {
  const bottomBar = document.querySelector<HTMLDivElement>('[data-testid="BottomBar"]');
  if (!bottomBar) {
    return false;
  }

  const buttons = bottomBar.querySelectorAll<HTMLButtonElement>('button[role="button"]');
  let clicked = false;
  buttons.forEach(btn => {
    if (!clicked && btn.textContent?.includes('Refuse non-essential')) {
      btn.click();
      clicked = true;
    }
  });
  if (clicked) {
    return true;
  }

  bottomBar.remove();
  return true;
};

export const closeOrRejectCookieBar = () => {
  const banner = document.querySelector<HTMLDivElement>('.js-cookiebar');
  if (!banner) {
    return false;
  }

  const rejectBtn = banner.querySelector<HTMLButtonElement>('.js-cookie-deny');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectUniConsent = () => {
  const banner = document.getElementById('uniccmp');
  if (!banner) {
    return false;
  }

  banner.remove();
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectPopupBox = () => {
  const popup = document.querySelector<HTMLDivElement>('#popup-box.popup-box');
  if (!popup) {
    return false;
  }

  const refuseBtn = popup.querySelector<HTMLButtonElement>('button[onclick*="refuse"]');
  if (refuseBtn) {
    refuseBtn.click();
    return true;
  }

  popup.remove();
  return true;
};

export const closeOrRejectXHCookiesModal = () => {
  const modal = document.querySelector<HTMLDivElement>('[data-role="cookies-modal"]');
  if (!modal) {
    return false;
  }

  const closeBtn = modal.querySelector<HTMLButtonElement>('button');
  if (closeBtn) {
    closeBtn.click();
    document.body.classList.remove('xh-scroll-disabled');
    return true;
  }

  modal.remove();
  document.body.classList.remove('xh-scroll-disabled');
  return true;
};

export const rejectCookieScript = () => {
  const banner = document.getElementById('cookiescript_injected');
  if (!banner) {
    return false;
  }

  const rejectBtn = document.getElementById('cookiescript_reject');
  if (rejectBtn) {
    rejectBtn.click();
    document.body.classList.remove('cookiescript_overlay');
    document.body.style.overflow = '';
    return true;
  }

  const wrapper = document.getElementById('cookiescript_injected_wrapper');
  if (wrapper) {
    wrapper.remove();
  } else {
    banner.remove();
  }
  document.body.classList.remove('cookiescript_overlay');
  document.body.style.overflow = '';
  return true;
};

export const rejectAWSCCC = () => {
  const banner = document.getElementById('awsccc-cb-c');
  if (!banner) {
    return false;
  }

  const declineBtn = document.getElementById('awsccc-cb-btn-decline');
  if (declineBtn) {
    declineBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectSquarespaceCookie = () => {
  const banner = document.querySelector<HTMLElement>('.gdpr-cookie-banner');
  if (!banner) {
    return false;
  }

  const declineBtn = banner.querySelector<HTMLButtonElement>('button.sqs-cookie-banner-v2-deny');
  if (declineBtn) {
    declineBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const rejectTermly = () => {
  const container = document.getElementById('termly-code-snippet-support');
  if (!container) {
    return false;
  }

  const declineBtn = container.querySelector<HTMLButtonElement>('[data-tid="banner-decline"]');
  if (declineBtn) {
    declineBtn.click();
    return true;
  }

  const prompt = container.querySelector<HTMLElement>('.t-consentPrompt');
  if (prompt) {
    prompt.remove();
    return true;
  }

  return false;
};

export const closeOrRejectCookieConsent = () => {
  const banner = document.querySelector<HTMLDivElement>('.cc-window');
  if (!banner) {
    return false;
  }

  const denyBtn = banner.querySelector<HTMLButtonElement>('.cc-btn.cc-deny');
  if (denyBtn) {
    denyBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectWorkableCookie = () => {
  const dialog = document.querySelector<HTMLDivElement>('[data-ui="cookie-consent"]');
  if (!dialog) {
    return false;
  }

  const declineBtn = dialog.querySelector<HTMLButtonElement>(
    'button[data-ui="cookie-consent-decline"]'
  );
  if (declineBtn) {
    declineBtn.click();
    return true;
  }

  dialog.remove();
  const backdrop = document.querySelector<HTMLDivElement>('[data-ui="backdrop"]');
  if (backdrop) {
    backdrop.remove();
  }
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectWebToffee = () => {
  const banner = document.getElementById('cookie-law-info-bar');
  if (!banner) {
    return false;
  }

  const rejectBtn = banner.querySelector<HTMLElement>(
    '#wt-cli-reject-btn, [data-cli_action="reject"]'
  );
  if (rejectBtn) {
    rejectBtn.click();
    cleanupWebToffeeOverlay();
    return true;
  }

  const container = document.querySelector<HTMLDivElement>('.wt-cli-cookie-bar-container');
  if (container) {
    container.remove();
  } else {
    banner.remove();
  }
  cleanupWebToffeeOverlay();
  return true;
};

const cleanupWebToffeeOverlay = () => {
  document
    .querySelectorAll<HTMLDivElement>('.cli-popupbar-overlay, .cli-settings-overlay')
    .forEach(el => el.remove());
  document.body.classList.remove('cli-barmodal-open');
  document.body.style.overflow = '';
};

export const closeOrRejectBorgerCookie = () => {
  const banner = document.querySelector<HTMLDivElement>('.js-cookiebanner');
  if (!banner) {
    return false;
  }

  const rejectBtn = document.getElementById('RejectCookieLawButton') as HTMLButtonElement | null;
  if (rejectBtn) {
    rejectBtn.click();
    cleanupBorgerOverlay();
    return true;
  }

  banner.remove();
  cleanupBorgerOverlay();
  return true;
};

const cleanupBorgerOverlay = () => {
  const backdrop = document.querySelector<HTMLDivElement>('.dialog-backdrop');
  if (backdrop) {
    backdrop.remove();
  }
  document.body.style.overflow = '';
};

export const closeOrRejectEzoic = () => {
  const wrapper = document.getElementById('ez-cookie-dialog-wrapper');
  if (!wrapper) {
    return false;
  }

  const rejectBtn = document.getElementById('ez-reject-all') as HTMLButtonElement | null;
  if (rejectBtn && rejectBtn.style.display !== 'none') {
    rejectBtn.click();
    return true;
  }

  const manageBtn = document.getElementById('ez-manage-settings') as HTMLButtonElement | null;
  if (manageBtn) {
    manageBtn.click();
    return false;
  }

  const container = document.getElementById('ez-cmpv2-container');
  if (container) {
    container.remove();
  } else {
    wrapper.remove();
  }
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectGitBookCookies = () => {
  const dialog = document.querySelector<HTMLDivElement>('[data-testid="cookies-dialog"]');
  if (!dialog) {
    return false;
  }

  const closeBtn = dialog.querySelector<HTMLButtonElement>('button[aria-label="Close"]');
  if (closeBtn) {
    closeBtn.click();
    return true;
  }

  dialog.remove();
  return true;
};

export const closeOrRejectOneUptimeCookie = () => {
  const banner = document.querySelector<HTMLDivElement>('#cookie.cookie-banner');
  if (!banner) {
    return false;
  }

  const rejectBtn = banner.querySelector<HTMLButtonElement>('button[onclick*="rejectCookies"]');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectSubstackCookie = () => {
  const banner = document.querySelector<HTMLDivElement>('[class*="cookieBanner-"]');
  if (!banner) {
    return false;
  }

  const buttons = banner.querySelectorAll<HTMLButtonElement>('button');
  let clicked = false;
  buttons.forEach(btn => {
    if (!clicked) {
      const text = btn.textContent?.trim().toLowerCase();
      if (text === 'reject') {
        btn.click();
        clicked = true;
      }
    }
  });
  if (clicked) {
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectAliExpressGDPR = () => {
  const container = document.getElementById('gdpr-new-container');
  if (!container) {
    return false;
  }

  const buttons = container.querySelectorAll<HTMLButtonElement>('button');
  if (buttons.length === 3) {
    buttons[1].click();
    return true;
  }

  container.remove();
  const wrapper = document.getElementById('voyager-gdpr-2025');
  if (wrapper) {
    wrapper.remove();
  }
  return true;
};

export const closeOrRejectCookieNotice = () => {
  const banner = document.getElementById('cookieNotice');
  if (!banner) {
    return false;
  }

  banner.remove();
  return true;
};

export const closeOrRejectKetch = () => {
  const root = document.getElementById('lanyard_root');
  if (!root) {
    return false;
  }

  const rejectBtn = document.getElementById(
    'ketch-banner-button-secondary'
  ) as HTMLButtonElement | null;
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  root.remove();
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectMdCookieAllow = () => {
  const saveLink = document.getElementById('md_cookie_allow-button-save') as HTMLElement | null;
  if (saveLink) {
    saveLink.click();
    return true;
  }

  const saveBtn = document.getElementById(
    'md_cookie_allow-button-save2'
  ) as HTMLButtonElement | null;
  if (saveBtn) {
    saveBtn.click();
    return true;
  }

  const banner = document.querySelector<HTMLDivElement>(
    '[id^="md_cookie_allow-"]:not([id$="-set"])'
  );
  if (banner) {
    banner.remove();
    return true;
  }
  return false;
};

export const closeOrRejectConsentManager = () => {
  const box = document.getElementById('cmpbox');
  if (box) {
    const rejectBtn = box.querySelector<HTMLElement>('.cmpboxbtn.cmpboxbtnno');
    if (rejectBtn) {
      rejectBtn.click();
      cleanupConsentManager();
      return true;
    }

    const saveBtn = box.querySelector<HTMLElement>('.cmpboxbtn.cmpboxbtnsave');
    if (saveBtn) {
      saveBtn.click();
      cleanupConsentManager();
      return true;
    }

    box.remove();
    cleanupConsentManager();
    return true;
  }

  const wrapper = document.getElementById('cmpwrapper');
  if (wrapper) {
    wrapper.remove();
    cleanupConsentManager();
    return true;
  }

  return false;
};

const cleanupConsentManager = () => {
  const bg = document.querySelector<HTMLDivElement>('.cmpboxBG');
  if (bg) {
    bg.remove();
  }
  document.body.style.overflow = '';
};

export const closeOrRejectRelyance = () => {
  const banner = document.getElementById('relyance-banner-container');
  if (!banner) {
    return false;
  }

  const buttons = banner.querySelectorAll<HTMLElement>('[role="button"]');
  let clicked = false;
  buttons.forEach(btn => {
    if (!clicked) {
      const label = btn.getAttribute('aria-label') || '';
      if (label.toLowerCase().includes('reject')) {
        btn.click();
        clicked = true;
      }
    }
  });
  if (clicked) {
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectOsano = () => {
  const dialog = document.querySelector<HTMLDivElement>('.osano-cm-dialog');
  if (!dialog) {
    return false;
  }

  const denyBtn = dialog.querySelector<HTMLButtonElement>('.osano-cm-button--type_deny');
  if (denyBtn) {
    denyBtn.click();
    return true;
  }

  dialog.remove();
  return true;
};

export const closeOrRejectRaiderCookie = () => {
  const wrapper = document.querySelector<HTMLDivElement>('.cookie-footer--wrapper');
  if (!wrapper) {
    return false;
  }

  const rejectBtn = wrapper.querySelector<HTMLButtonElement>('.cookie-footer--reject_button');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  wrapper.remove();
  return true;
};

export const closeOrRejectHubspotCookie = () => {
  const alert = document.getElementById('gdprAlert');
  if (!alert) {
    return false;
  }

  const confirmBtn = document.getElementById('gdprConfirm') as HTMLButtonElement | null;
  if (confirmBtn) {
    confirmBtn.click();
    alert.remove();
    return true;
  }

  const manageBtn = document.getElementById('gdprManage') as HTMLButtonElement | null;
  if (manageBtn) {
    manageBtn.click();
    return false;
  }

  alert.remove();
  return true;
};

export const closeOrRejectMooveGDPR = () => {
  const banner = document.getElementById('moove_gdpr_cookie_info_bar');
  if (!banner) {
    return false;
  }

  const rejectBtn = banner.querySelector<HTMLButtonElement>('.moove-gdpr-infobar-reject-btn');
  if (rejectBtn) {
    rejectBtn.click();
    document.body.classList.remove('gdpr-infobar-visible');
    return true;
  }

  banner.remove();
  document.body.classList.remove('gdpr-infobar-visible');
  return true;
};

export const closeOrRejectCookieHub = () => {
  const container = document.querySelector<HTMLDivElement>('.ch2-container');
  if (!container) {
    return false;
  }

  const denyBtn = container.querySelector<HTMLButtonElement>('.ch2-deny-all-btn');
  if (denyBtn) {
    denyBtn.click();
    return true;
  }

  container.remove();
  return true;
};

export const closeOrRejectHubSpotCookie = () => {
  const banner = document.getElementById('hs-eu-cookie-confirmation');
  if (!banner) {
    return false;
  }

  const declineBtn = document.getElementById('hs-eu-decline-button');
  if (declineBtn) {
    declineBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectConsentPro = () => {
  const banner = document.querySelector<HTMLDivElement>(
    '[fs-consent-element="banner"][fs-consent-active]'
  );
  if (!banner) {
    return false;
  }

  const denyBtn = banner.querySelector<HTMLButtonElement>(
    '[fs-consent-element="deny"], [data-consent="deny"]'
  );
  if (denyBtn) {
    denyBtn.click();
    return true;
  }

  banner.removeAttribute('fs-consent-active');
  banner.style.display = 'none';
  return true;
};

export const closeOrRejectXHCookiesAnnounce = () => {
  const banner = document.querySelector<HTMLDivElement>('[class*="cookiesAnnounce"]');
  if (!banner) {
    return false;
  }

  const okBtn = banner.querySelector<HTMLButtonElement>('button');
  if (okBtn) {
    okBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectShopifyPrivacy = () => {
  const banner = document.getElementById('shopify-pc__banner');
  if (!banner) {
    return false;
  }

  const declineBtn = document.getElementById(
    'shopify-pc__banner__btn-decline'
  ) as HTMLButtonElement | null;
  if (declineBtn) {
    declineBtn.click();
    cleanupShopifyPrivacy();
    return true;
  }

  const prefsDeclineBtn = document.getElementById(
    'shopify-pc__prefs__header-decline'
  ) as HTMLButtonElement | null;
  if (prefsDeclineBtn) {
    prefsDeclineBtn.click();
    cleanupShopifyPrivacy();
    return true;
  }

  const wrapper = document.querySelector<HTMLDivElement>('.shopify-pc__banner__wrapper');
  if (wrapper) {
    wrapper.remove();
  } else {
    banner.remove();
  }
  cleanupShopifyPrivacy();
  return true;
};

export const closeOrRejectMicrosoftWCP = () => {
  const banner = document.getElementById('wcpConsentBannerCtrl');
  if (!banner) {
    return false;
  }

  const buttons = banner.querySelectorAll<HTMLButtonElement>('button');
  let clicked = false;
  buttons.forEach(btn => {
    if (!clicked) {
      const text = btn.textContent?.trim().toLowerCase();
      if (text === 'reject') {
        btn.click();
        clicked = true;
      }
    }
  });
  if (clicked) {
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectMediaFireCookie = () => {
  const banner = document.getElementById('cookie-accept-footer');
  if (!banner) {
    return false;
  }

  const closeBtn = banner.querySelector<HTMLAnchorElement>('.CookieAcceptance-close');
  if (closeBtn) {
    closeBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

const cleanupShopifyPrivacy = () => {
  const prefs = document.getElementById('shopify-pc__prefs');
  if (prefs) {
    prefs.remove();
  }
  const overlay = document.querySelector<HTMLDivElement>('.shopify-pc__prefs__overlay');
  if (overlay) {
    overlay.remove();
  }
  document.body.style.overflow = '';
};

export const closeOrRejectPornhubCookie = () => {
  // Full cookie banner with reject option
  const fullBanner = document.getElementById('cookieBanner');
  if (fullBanner && !fullBanner.classList.contains('hidden')) {
    const rejectBtn = fullBanner.querySelector<HTMLButtonElement>('.cbSecondaryCTA');
    if (rejectBtn) {
      rejectBtn.click();
      return true;
    }
    const closeBtn = fullBanner.querySelector<HTMLButtonElement>('.cbCloseButton');
    if (closeBtn) {
      closeBtn.click();
      return true;
    }
  }

  // Global cookie banner — no reject button, click customize to open full banner
  const globalBanner = document.getElementById('globalCookieBanner');
  if (globalBanner && !globalBanner.classList.contains('hidden')) {
    const customizeBtn = globalBanner.querySelector<HTMLButtonElement>(
      '.js-customizeGlobalCookies'
    );
    if (customizeBtn) {
      customizeBtn.click();
      return false;
    }
    const closeBtn = globalBanner.querySelector<HTMLButtonElement>('.js-closeGlobalBanner');
    if (closeBtn) {
      closeBtn.click();
      return true;
    }
  }

  return false;
};

export const closeOrRejectTohoCookie = () => {
  const modal = document.querySelector<HTMLDivElement>('.js-modalCookie');
  if (!modal) {
    return false;
  }

  const saveBtn = modal.querySelector<HTMLAnchorElement>('.js-modal-save-settings');
  if (saveBtn) {
    saveBtn.click();
    return true;
  }

  const closeBtn = modal.querySelector<HTMLElement>('.js-modal-close-cookie');
  if (closeBtn) {
    closeBtn.click();
    return true;
  }

  modal.remove();
  return true;
};

export const closeOrRejectSnigelCmp = () => {
  const root = document.getElementById('fast-cmp-root');
  if (!root) {
    return false;
  }

  const buttons = root.querySelectorAll<HTMLButtonElement>('button');
  let clicked = false;
  buttons.forEach(btn => {
    if (!clicked) {
      const text = btn.textContent?.trim().toUpperCase();
      if (
        text === 'REJECT ALL' ||
        text === 'DENY' ||
        text === 'DISAGREE' ||
        text === 'REJECT' ||
        text === 'I DISAGREE'
      ) {
        btn.click();
        clicked = true;
      }
    }
  });
  if (clicked) {
    cleanupSnigelCmp();
    return true;
  }

  root.remove();
  cleanupSnigelCmp();
  return true;
};

const cleanupSnigelCmp = () => {
  document.documentElement.removeAttribute('data-fast-cmp-locked');
  document.body.style.overflow = '';
};

export const closeOrRejectAmazonCookie = () => {
  const wrapper = document.getElementById('sp-cc-wrapper');
  if (!wrapper) {
    return false;
  }

  const rejectBtn = document.getElementById('sp-cc-rejectall-link') as HTMLInputElement | null;
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  wrapper.remove();
  return true;
};

export const closeOrRejectMudBlazorCC = () => {
  const container = document.querySelector<HTMLDivElement>('.mud-cc-container');
  if (!container) {
    return false;
  }

  const buttons = container.querySelectorAll<HTMLButtonElement>('.mud-cc-actions button');
  let clicked = false;
  buttons.forEach(btn => {
    if (!clicked) {
      const text = btn.textContent?.trim().toLowerCase();
      if (text === 'close' || text === 'decline' || text === 'reject') {
        btn.click();
        clicked = true;
      }
    }
  });
  if (clicked) {
    return true;
  }

  container.remove();
  return true;
};

export const closeOrRejectGetAdBlockCookie = () => {
  const banner = document.getElementById('cookie_notification_banner');
  if (!banner) {
    return false;
  }

  const saveBtn = document.getElementById('save-preferences') as HTMLButtonElement | null;
  if (saveBtn) {
    saveBtn.click();
    return true;
  }

  const settingsBtn = document.getElementById('cookie-settings') as HTMLButtonElement | null;
  if (settingsBtn) {
    settingsBtn.click();
    return false;
  }

  const cookieBanner = document.getElementById('cookie-banner');
  if (cookieBanner) {
    cookieBanner.remove();
  } else {
    banner.remove();
  }
  return true;
};

export const closeOrRejectSnapcraftCookie = () => {
  const modal = document.querySelector<HTMLDivElement>('.cookie-notification-modal');
  if (!modal) {
    return false;
  }

  const closeBtn = modal.querySelector<HTMLButtonElement>('.p-modal__close');
  if (closeBtn) {
    closeBtn.click();
    return true;
  }

  modal.remove();
  return true;
};

export const closeOrRejectCCConsentBanner = () => {
  const banner = document.getElementById('cc-consent-banner');
  if (!banner) {
    return false;
  }

  const rejectBtn = document.getElementById('cc-reject-all') as HTMLButtonElement | null;
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectSilktide = () => {
  const banner = document.getElementById('silktide-banner');
  if (!banner) {
    return false;
  }

  const rejectBtn = banner.querySelector<HTMLButtonElement>('button.reject-all');
  if (rejectBtn) {
    rejectBtn.click();
    cleanupSilktide();
    return true;
  }

  banner.remove();
  cleanupSilktide();
  return true;
};

const cleanupSilktide = () => {
  const backdrop = document.getElementById('silktide-backdrop');
  if (backdrop) {
    backdrop.remove();
  }
  const wrapper = document.getElementById('silktide-wrapper');
  if (wrapper) {
    wrapper.remove();
  }
  document.body.style.overflow = '';
};

export const closeOrRejectCookieFirst = () => {
  const root = document.getElementById('cookiefirst-root');
  if (!root) {
    return false;
  }

  const rejectBtn = root.querySelector<HTMLButtonElement>('[data-cookiefirst-action="reject"]');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  root.remove();
  return true;
};

export const closeOrRejectABConsent = () => {
  const root = document.getElementById('__abconsent-cmp');
  // The loader injects an empty root before the dialog renders; wait for it instead of
  // removing the root and marking the provider done
  if (!root || root.childElementCount === 0) {
    return false;
  }

  // Sirdata renders "Do not accept" as a span marked with a stable override attribute
  const noConsentLink = root.querySelector<HTMLElement>('[data-sd-override="noConsentLink"]');
  if (noConsentLink) {
    noConsentLink.click();
    cleanupABConsent(root);
    return true;
  }

  const buttons = root.querySelectorAll<HTMLButtonElement>('button');
  let clicked = false;
  buttons.forEach(btn => {
    if (!clicked) {
      const text = btn.textContent?.trim().toLowerCase();
      if (
        text === 'nie akceptuj' ||
        text === 'do not accept' ||
        text === 'ne pas accepter' ||
        text === 'continuer sans accepter' ||
        text === 'reject all' ||
        text === 'refuse all' ||
        text === 'tout refuser' ||
        text === 'reject' ||
        text === 'refuse'
      ) {
        // Newer Sirdata templates wrap the label in a [data-sd-override] span; clicking it
        // bubbles to the button so either listener placement is covered
        (btn.querySelector<HTMLElement>('[data-sd-override]') ?? btn).click();
        clicked = true;
      }
    }
  });

  cleanupABConsent(root);
  return true;
};

// Sirdata locks scrolling with an sd-cmp-* class that can sit on <html> as well as <body>
const cleanupABConsent = (root: HTMLElement) => {
  root.remove();
  [document.documentElement, document.body].forEach(el => {
    Array.from(el.classList)
      .filter(cls => cls.startsWith('sd-cmp-'))
      .forEach(cls => el.classList.remove(cls));
    el.style.overflow = '';
  });
};

export const closeOrRejectBoschConsent = () => {
  const container = document.querySelector<HTMLDivElement>('.bosch-consent-container');
  if (!container) {
    return false;
  }

  const saveBtn = document.getElementById('consentSave') as HTMLButtonElement | null;
  if (saveBtn) {
    saveBtn.click();
    cleanupBoschConsent();
    return true;
  }

  container.remove();
  cleanupBoschConsent();
  return true;
};

const cleanupBoschConsent = () => {
  const overlay = document.querySelector<HTMLDivElement>('.bosch-consent-overlay');
  if (overlay) {
    overlay.remove();
  }
  document.body.style.overflow = '';
};

export const closeOrRejectWPPrivacy = () => {
  const dialog = document.querySelector<HTMLDivElement>('[role="dialog"][aria-modal="true"]');
  if (!dialog) {
    return false;
  }

  const buttons = dialog.querySelectorAll<HTMLButtonElement>('button');
  let clicked = false;
  buttons.forEach(btn => {
    if (!clicked) {
      const text = btn.textContent?.trim().toLowerCase();
      if (text?.startsWith('odrzucam')) {
        btn.click();
        clicked = true;
      }
    }
  });
  if (clicked) {
    return true;
  }

  dialog.remove();
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectYleConsent = () => {
  const container = document.getElementById('yle-consent-sdk-container');
  if (!container) {
    return false;
  }

  const necessaryBtn = container.querySelector<HTMLButtonElement>(
    'button[name="accept-necessary-consents"]'
  );
  if (necessaryBtn) {
    necessaryBtn.click();
    return true;
  }

  container.remove();
  return true;
};

export const closeOrRejectEUCookieCompliance = () => {
  const popup = document.getElementById('sliding-popup');
  if (!popup) {
    return false;
  }

  const minimalBtn = popup.querySelector<HTMLElement>(
    '.eu-cookie-compliance-rocketship--accept-minimal'
  );
  if (minimalBtn) {
    minimalBtn.click();
    return true;
  }

  const saveBtn = popup.querySelector<HTMLButtonElement>(
    '.eu-cookie-compliance-save-preferences-button'
  );
  if (saveBtn) {
    saveBtn.click();
    return true;
  }

  popup.remove();
  document.body.classList.remove('eu-cookie-compliance-popup-open');
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectSuccessFactors = () => {
  const rejectBtn = document.getElementById('cookie-reject') as HTMLButtonElement | null;
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  const modalRejectBtn = document.getElementById(
    'cookiemanagerrejectall'
  ) as HTMLButtonElement | null;
  if (modalRejectBtn) {
    modalRejectBtn.click();
    return true;
  }

  const banner = document.querySelector<HTMLDivElement>('.cookiePolicy.cookiemanager');
  if (banner) {
    banner.remove();
    document.getElementById('cookieManagerModal')?.remove();
    document.querySelector('.modal-backdrop')?.remove();
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    return true;
  }

  return false;
};

export const closeOrRejectPandectes = () => {
  const banner = document.getElementById('pandectes-banner');
  if (!banner) {
    return false;
  }

  const rejectAllBtn = document.querySelector<HTMLButtonElement>('.pd-cp-ui-rejectAll');
  if (rejectAllBtn) {
    rejectAllBtn.click();
    const saveBtn = document.querySelector<HTMLButtonElement>('.pd-cp-ui-save');
    if (saveBtn) {
      saveBtn.click();
    }
  }

  banner.remove();
  cleanupPandectes();
  return true;
};

const cleanupPandectes = () => {
  const overlay = document.getElementById('gdpr-blocking-page-overlay');
  if (overlay) {
    overlay.remove();
  }
  const prefs = document.getElementById('pd-cp-preferences');
  if (prefs) {
    prefs.remove();
  }
  document.body.classList.remove('cc-scrolling-disabled');
  document.body.style.overflow = '';
};

export const closeOrRejectR42 = () => {
  const dialog = document.getElementById('r42CookieBar') as HTMLDialogElement | null;
  if (!dialog) {
    return false;
  }

  const denyBtn = dialog.querySelector<HTMLButtonElement>('.cw-deny');
  if (denyBtn) {
    denyBtn.click();
    return true;
  }

  dialog.remove();
  return true;
};

export const closeOrRejectGravito = () => {
  const root = document.getElementById('gravitoCMPRoot');
  if (!root) {
    return false;
  }

  const rejectBtn = document.getElementById(
    'gravitoTCFCMP-layer1-reject-all'
  ) as HTMLButtonElement | null;
  if (rejectBtn) {
    rejectBtn.click();
    cleanupGravito();
    return true;
  }

  root.remove();
  cleanupGravito();
  return true;
};

const cleanupGravito = () => {
  const overlay = document.querySelector<HTMLDivElement>('.gravitoCMP-opaque-container');
  if (overlay) {
    overlay.remove();
  }
  document.body.classList.remove('gravitoCMP-isOpen');
  document.body.style.overflow = '';
};

export const closeOrRejectSuptGdpr = () => {
  const banner = document.querySelector<HTMLDivElement>('.supt-gdpr-banner');
  if (!banner) {
    return false;
  }

  const rejectBtn = banner.querySelector<HTMLButtonElement>('.supt-gdpr-banner__reject-button');
  if (rejectBtn) {
    rejectBtn.click();
    cleanupSuptGdpr();
    return true;
  }

  banner.remove();
  cleanupSuptGdpr();
  return true;
};

const cleanupSuptGdpr = () => {
  const root = document.querySelector<HTMLDivElement>('.supt-gdpr');
  if (root) {
    root.remove();
  }
  document.body.style.overflow = '';
};

export const closePdf24Consent = () => {
  const overlay = document.getElementById('consentManagerOverlay');
  if (!overlay) {
    return false;
  }
  overlay.remove();
  document.documentElement.classList.remove('hasConsentManagerOverlay');
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectTealiumGDPR = () => {
  const modal = document.getElementById('__tealiumGDPRecModal');
  if (!modal) {
    return false;
  }

  const declineBtn = document.getElementById('consent_prompt_decline') as HTMLButtonElement | null;
  if (declineBtn) {
    declineBtn.click();
    document.body.classList.remove('removeScrollEffect');
    return true;
  }

  modal.remove();
  document.body.classList.remove('removeScrollEffect');
  document.body.style.overflow = '';
  return true;
};

export const closeWestJetCookie = () => {
  const banner = document.querySelector<HTMLDivElement>(
    '[class*="CookieAcceptanceBanner-module--banner"]'
  );
  if (!banner) {
    return false;
  }
  banner.remove();
  return true;
};
export const closeOrRejectGovUkCookie = () => {
  const banner = document.getElementById('global-cookie-message');
  if (!banner) {
    return false;
  }

  const rejectBtn = banner.querySelector<HTMLButtonElement>('button[data-reject-cookies="true"]');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectAudacityConsent = () => {
  const popup = document.getElementById('consent-popup');
  if (!popup) {
    return false;
  }

  const rejectLink = document.getElementById('reject') as HTMLAnchorElement | null;
  if (rejectLink) {
    rejectLink.click();
    return true;
  }

  popup.remove();
  return true;
};

export const closeOrRejectMkDocsConsent = () => {
  const consent = document.querySelector<HTMLDivElement>('[data-md-component="consent"]');
  if (!consent) {
    return false;
  }

  // The reset button unchecks every category before saving the choice
  const rejectBtn = consent.querySelector<HTMLButtonElement>('button[type="reset"]');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  consent.remove();
  return true;
};

export const closeOrRejectBlitzortungCookie = () => {
  // blitzortung.org: hidden "Use necessary cookies only" button calls change(1)
  const topDiv = document.getElementById('topdiv');
  if (topDiv?.querySelector('.cookie_div')) {
    const necessaryBtn = topDiv.querySelector<HTMLElement>('[onclick="change(1)"]');
    if (necessaryBtn) {
      necessaryBtn.click();
      return true;
    }
    topDiv.remove();
    return true;
  }

  // limaps.org: no reject button, so open the settings and accept the
  // selection with only the (disabled, pre-checked) necessary category
  const background = document.getElementById('cookie-background');
  if (background?.querySelector('.cookie-div')) {
    const extendBtn = document.getElementById('cookie-extend-button');
    const selectBtn = document.getElementById('cookie-select-button');
    if (selectBtn) {
      extendBtn?.click();
      selectBtn.click();
      return true;
    }
    background.remove();
    return true;
  }

  return false;
};

export const closeOrRejectCookieInformation = () => {
  const overlay = document.getElementById('coiOverlay');
  if (!overlay) {
    return false;
  }

  const declineBtn = document.getElementById('declineButton');
  if (declineBtn) {
    declineBtn.click();
    cleanupCookieInformation();
    return true;
  }

  // Some configs hide the decline button; submitting the untouched
  // category checkboxes (all unchecked) consents to necessary cookies only
  const updateBtn = document.getElementById('updateButton');
  if (updateBtn) {
    updateBtn.click();
    cleanupCookieInformation();
    return true;
  }

  overlay.remove();
  cleanupCookieInformation();
  return true;
};

const cleanupCookieInformation = () => {
  document.documentElement.classList.remove('noScroll');
  document.body.style.overflow = '';
};

export const closeOrRejectKlaro = () => {
  const notice = document.getElementById('klaro-cookie-notice');
  if (!notice) {
    return false;
  }

  const declineBtn = notice.querySelector<HTMLButtonElement>('.cn-decline');
  if (declineBtn) {
    declineBtn.click();
    return true;
  }

  // Modal variant wraps the notice in .cookie-modal with a .cm-bg backdrop
  const modal = notice.closest<HTMLDivElement>('.cookie-modal');
  (modal ?? notice).remove();
  return true;
};

export const closeOrRejectMSECookie = () => {
  const dialog = document.querySelector<HTMLDialogElement>(
    '[data-testid="accept-our-cookies-dialog"]'
  );
  if (!dialog) {
    return false;
  }

  const rejectBtn = document.getElementById('banner-reject');
  if (rejectBtn) {
    rejectBtn.click();
    document.body.classList.remove('non-scrollable');
    return true;
  }

  // Remove the wrapper so the .blackout backdrop goes too
  const wrapper = dialog.closest<HTMLDivElement>('.cookie-consent');
  (wrapper ?? dialog).remove();
  document.body.classList.remove('non-scrollable');
  document.body.style.overflow = '';
  return true;
};

export const closeBoltCookies = () => {
  // Bolt (Trafalgar Releasing) sites: no reject button and every preference
  // toggle defaults to on, so removal is the only option
  const banner = document.querySelector<HTMLDivElement>(
    '[data-section="cookies"][class*="cookies__container__"]'
  );
  if (!banner) {
    return false;
  }
  banner.remove();
  return true;
};

export const closeOrRejectWMRCookie = () => {
  const banner = document.getElementById('wmr-banner');
  if (!banner) {
    return false;
  }

  const rejectBtn = document.getElementById('wmr-btn-reject');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectCivicCookieControl = () => {
  const notify = document.getElementById('ccc-notify');
  if (!notify) {
    return false;
  }

  const rejectBtn = document.getElementById('ccc-notify-reject');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  const root = document.getElementById('ccc');
  (root ?? notify).remove();
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectGGCookieConsent = () => {
  const host = document.querySelector<HTMLElement>('app-gg-cookie-consent-management-banner');
  if (!host) {
    return false;
  }

  const rejectBtn = host.querySelector<HTMLButtonElement>('.btn-essential');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  host.remove();
  return true;
};

export const closeOrRejectShopwareCookie = () => {
  const banner = document.querySelector<HTMLDivElement>(
    '.cookie-permission-container[data-cookie-permission]'
  );
  if (!banner) {
    return false;
  }

  // Stock Shopware's .js-cookie-permission-button only allows technically
  // required cookies. Plugins that attach data-default-groups turn it into an
  // accept for those groups, so only click it when that attribute is absent.
  const denyWrapper = banner.querySelector<HTMLElement>('.js-cookie-permission-button');
  const denyBtn = denyWrapper?.querySelector<HTMLButtonElement>('button');
  if (denyWrapper && denyBtn && !denyWrapper.hasAttribute('data-default-groups')) {
    denyBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectGallupCookie = () => {
  const banner = document.querySelector<HTMLElement>('section[title="Gallup Cookie Banner"]');
  if (!banner) {
    return false;
  }

  // "Save Preferences" with only the required (disabled) category checked rejects the rest.
  const saveBtn = banner.querySelector<HTMLButtonElement>('[data-gcbb="opt-in-selected"]');
  if (saveBtn) {
    banner
      .querySelectorAll<HTMLInputElement>('input[type="checkbox"]:not([disabled])')
      .forEach(input => {
        input.checked = false;
      });
    saveBtn.click();
    cleanupGallupCookie();
    return true;
  }

  banner.remove();
  document.querySelector<HTMLDivElement>('[id^="gcb-sizer"]')?.remove();
  cleanupGallupCookie();
  return true;
};

const cleanupGallupCookie = () => {
  document.body.classList.remove('gcb-open');
  document.body.style.overflow = '';
};

export const closeOrRejectWPConsent = () => {
  const host = document.getElementById('wpconsent-container');
  const holder = host?.shadowRoot?.querySelector<HTMLElement>('#wpconsent-banner-holder');
  if (!host || !holder) {
    return false;
  }

  const rejectBtn = holder.querySelector<HTMLButtonElement>('.wpconsent-cancel-cookies');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  holder.classList.remove('wpconsent-banner-visible');
  return true;
};

export const closeUniorGdpr = () => {
  const banner = document.getElementById('gdpr-popup');
  if (!banner) {
    return false;
  }

  // Only "I agree" and an async-loaded settings window are offered, so remove the banner.
  banner.remove();
  return true;
};

export const closeOrRejectCCM19 = () => {
  const root = document.querySelector<HTMLDivElement>('.ccm-root');
  if (!root) {
    return false;
  }

  // CCM19 ignores untrusted clicks on its save buttons, but its decline handler accepts them.
  // The control panel ships a disabled "Withdraw consent to all" button with that handler.
  const declineBtn =
    root.querySelector<HTMLButtonElement>('#ccm-widget .ccm--decline-cookies') ??
    root.querySelector<HTMLButtonElement>('.ccm--decline-cookies');
  if (declineBtn) {
    declineBtn.disabled = false;
    declineBtn.click();
    cleanupCCM19();
    return true;
  }

  root.remove();
  cleanupCCM19();
  return true;
};

const cleanupCCM19 = () => {
  document.documentElement.classList.remove('ccm-blocked');
  document.body.classList.remove('ccm-blocked');
  document.querySelectorAll<HTMLElement>('[data-ccm-orig-inert]').forEach(el => {
    el.inert = el.getAttribute('data-ccm-orig-inert') === '1';
    el.removeAttribute('data-ccm-orig-inert');
  });
  document.body.style.overflow = '';
};

export const closeOrRejectSamsungSemiCookie = () => {
  const banner = document.getElementById('cookie_component_emea');
  if (!banner) {
    return false;
  }

  // "Continue without accepting" dismisses the banner with only essential cookies.
  const continueBtn = banner.querySelector<HTMLButtonElement>('.btnCookiePopupClose');
  if (continueBtn) {
    continueBtn.click();
    document.body.style.overflow = '';
    return true;
  }

  banner.remove();
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectBBConsent = () => {
  const root = document.getElementById('bbconsent');
  if (!root) {
    return false;
  }

  // "Doar cookie-uri obligatorii" accepts only the strictly necessary cookies.
  const necessaryBtn = root.querySelector<HTMLButtonElement>('.cm-btn-onlynecessary');
  if (necessaryBtn) {
    necessaryBtn.click();
    return true;
  }

  root.remove();
  return true;
};

export const closeOrRejectAnalyticsConsent = () => {
  const banner = document.querySelector<HTMLElement>('section.analytics-consent');
  if (!banner) {
    return false;
  }

  // The buttons carry no classes, so pick the one labelled "Reject analytics".
  const rejectBtn = Array.from(
    banner.querySelectorAll<HTMLButtonElement>('.analytics-consent__actions button')
  ).find(btn => btn.textContent?.trim().toLowerCase().startsWith('reject'));
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeWPPlansza = () => {
  const dialog = document.querySelector<HTMLDivElement>(
    '[role="dialog"][aria-label="Plansza informacyjna WP"]'
  );
  if (!dialog) {
    return false;
  }

  // The first layer only offers "Akceptuję" and advanced settings, so remove the board.
  const board =
    dialog.parentElement?.parentElement === document.body ? dialog.parentElement : dialog;
  board.remove();

  // The board adds a hashed body class that blurs every body child and locks scrolling.
  Array.from(document.body.children).forEach(child => {
    if (child instanceof HTMLElement && window.getComputedStyle(child).filter.includes('blur')) {
      child.style.setProperty('filter', 'none', 'important');
    }
  });
  if (window.getComputedStyle(document.body).overflow === 'hidden') {
    document.body.style.setProperty('overflow', 'auto', 'important');
  }
  return true;
};

export const closeOrRejectAcrisCookieConsent = () => {
  const modal = document.getElementById('ccAcivateModal');
  if (!modal) {
    return false;
  }

  const onlyFunctionalBtn = modal.querySelector<HTMLButtonElement>('#ccAcceptOnlyFunctional');
  if (onlyFunctionalBtn) {
    onlyFunctionalBtn.click();
    cleanupAcrisCookieConsent();
    return true;
  }

  // No reject button: clear every optional group switch, then "Save settings".
  const saveBtn = modal.querySelector<HTMLButtonElement>('#ccAcceptButton');
  if (saveBtn) {
    modal
      .querySelectorAll<HTMLInputElement>('input[data-groupid]:not([disabled])')
      .forEach(input => {
        input.checked = false;
      });
    saveBtn.click();
    cleanupAcrisCookieConsent();
    return true;
  }

  modal.remove();
  cleanupAcrisCookieConsent();
  return true;
};

const cleanupAcrisCookieConsent = () => {
  document.querySelectorAll<HTMLDivElement>('.modal-backdrop').forEach(el => el.remove());
  document.body.classList.remove('modal-open');
  document.body.style.overflow = '';
};

// DOCK renders its buttons inside a shadow root, so remove the host element.
export const closeBoschDockPrivacy = () => {
  const host = document.querySelector<HTMLElement>('dock-privacy-settings[visible]');
  if (!host) {
    return false;
  }

  host.remove();
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectClickio = () => {
  const root = document.getElementById('cl-consent');
  if (!root) {
    return false;
  }

  // The consent-or-pay variant (cl-consent-cl-pw) turns "reject" into "reject and subscribe",
  // which leads to a paywall, so only click decline on the regular banner
  if (!root.classList.contains('cl-consent-cl-pw')) {
    const declineBtn = Array.from(
      root.querySelectorAll<HTMLAnchorElement>(
        '[data-role="b_decline"], [data-role="b_decline_resurface"]'
      )
    ).find(btn => !btn.classList.contains('cl-consent__hidden'));
    if (declineBtn) {
      declineBtn.click();
      cleanupClickio();
      return true;
    }
  }

  root.remove();
  cleanupClickio();
  return true;
};

// Clickio locks scrolling with inline overflow: hidden !important on both <html> and <body>
const cleanupClickio = () => {
  document.body.classList.remove('clickio-cmp-ui-shown');
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
};

// Just Eat's PIE cookie banner renders inside an open shadow root; its "Necessary only" action is a
// pie-button host element with the click listener attached to it.
export const closeOrRejectPieCookieBanner = () => {
  const host = document.querySelector<HTMLElement>('pie-cookie-banner');
  if (!host) {
    return false;
  }

  const necessaryOnlyBtn = host.shadowRoot?.querySelector<HTMLElement>(
    '[data-test-id="actions-necessary-only"]'
  );
  if (necessaryOnlyBtn) {
    necessaryOnlyBtn.click();
    return true;
  }

  host.remove();
  return true;
};

// TLC Direct: no reject button, so leave the optional categories unchecked and save the selection.
export const closeOrRejectTlcCookieConsent = () => {
  const dialog = document.getElementById('cookie-consent');
  if (!dialog) {
    return false;
  }

  const acceptSelectionBtn = document.getElementById(
    'cookie-consent-btn-accept-some'
  ) as HTMLButtonElement | null;
  if (acceptSelectionBtn) {
    ['consent-marketing', 'consent-analytics'].forEach(id => {
      const checkbox = document.getElementById(id) as HTMLInputElement | null;
      if (checkbox) {
        checkbox.checked = false;
      }
    });
    acceptSelectionBtn.click();
    return true;
  }

  dialog.remove();
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectKjellmannConsent = () => {
  const rejectBtn = document.querySelector<HTMLButtonElement>(
    'button[data-consent-action="reject"]'
  );
  if (!rejectBtn) {
    return false;
  }

  // The inline consent script captures this click even before hydration and replays it later
  rejectBtn.click();
  document.documentElement.classList.remove('privacy-consent-pending');
  return true;
};

export const closeOrRejectDsslCookiesBanner = () => {
  const banner = document.querySelector<HTMLDivElement>('.js-cookiesBanner.is-active');
  if (!banner) {
    return false;
  }

  const saveBtn = banner.querySelector<HTMLButtonElement>('.js-cookiesConfirm');
  if (saveBtn) {
    banner.querySelectorAll<HTMLInputElement>('input.js-cookiesCheckbox').forEach(checkbox => {
      if (checkbox.checked) {
        checkbox.click();
      }
    });
    saveBtn.click();
    return true;
  }

  banner.classList.remove('is-active');
  return true;
};

export const closeOrRejectEnsighten = () => {
  const banner = document.getElementById('ensNotifyBanner');
  if (!banner) {
    return false;
  }

  const rejectBtn = document.getElementById('ensRejectAll') as HTMLButtonElement | null;
  if (rejectBtn) {
    rejectBtn.click();
  } else {
    banner.remove();
  }

  const backdrop = document.getElementById('ensBannerBG');
  if (backdrop) {
    backdrop.style.display = 'none';
  }
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectCanvaCookie = () => {
  const dialog = getCanvaCookieDialog();
  if (!dialog) {
    return false;
  }

  const rejectBtn = Array.from(dialog.querySelectorAll<HTMLButtonElement>('button')).find(btn =>
    /^reject all/i.test(btn.textContent?.trim() ?? '')
  );
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  // Localised banners: hide the non-modal dialog instead of removing React-managed nodes
  dialog.style.display = 'none';
  return true;
};

export const closeOrRejectNordConsentWidget = () => {
  const container = document.getElementById('consent-widget-container');
  if (!container) {
    return false;
  }

  const rejectBtn = container.querySelector<HTMLButtonElement>(
    '[data-testid="consent-widget-reject-all"]'
  );
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  container.remove();
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectWyckoffCookieConsent = () => {
  const banner = document.getElementById('cookie-consent');
  if (!banner) {
    return false;
  }

  const rejectBtn = banner.querySelector<HTMLButtonElement>('#cookie-reject');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  banner.classList.add('translate-y-full');
  document.documentElement.classList.remove('cookie-open');
  return true;
};

export const closeOrRejectFruugoCookieConsent = () => {
  const dialog = document.querySelector<HTMLDialogElement>(
    'dialog[data-modal-type="cookie-consent"][open]'
  );
  if (!dialog) {
    return false;
  }

  // The reject button has no stable attributes, only its label
  const rejectBtn = Array.from(dialog.querySelectorAll<HTMLButtonElement>('button')).find(btn =>
    /^reject/i.test(btn.textContent?.trim() ?? '')
  );
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  dialog.close();
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectMagefanCookieConsent = () => {
  const dialog = document.querySelector<HTMLDialogElement>('dialog.mf-cookie-modal-container');
  if (!dialog) {
    return false;
  }

  // Sites can hide the decline button with CSS; its click handler is still bound
  const declineBtn = dialog.querySelector<HTMLButtonElement>('.mf-decline');
  if (declineBtn) {
    declineBtn.click();
  }

  if (dialog.open) {
    dialog.close();
  }
  document.body.style.overflow = '';
  return true;
};

// XTB: no reject button, so switch off the optional categories in the settings popup and save.
export const closeOrRejectXtbCookiesBar = () => {
  const bar = document.getElementById('cookieBar');
  if (!bar) {
    return false;
  }

  const popup = document.getElementById('cookiesPopup');
  const saveBtn = popup?.querySelector<HTMLButtonElement>('.js-save-settings');
  if (popup && saveBtn) {
    popup
      .querySelectorAll<HTMLButtonElement>('.cookies-popup-switch.active:not(.is-required)')
      .forEach(toggle => toggle.click());
    saveBtn.click();
    return true;
  }

  bar.remove();
  return true;
};

export const closeOrRejectSwissupCookieBar = () => {
  const bar = document.getElementById('cookie-consent-bar');
  if (!bar) {
    return false;
  }

  // "Deny" stores necessary-only consent; the only other <button> is "Accept All"
  const denyBtn =
    bar.querySelector<HTMLButtonElement>('button[\\@click="acceptNecessary()"]') ||
    bar.querySelector<HTMLButtonElement>('button.btn-secondary');
  if (denyBtn) {
    denyBtn.click();
    return true;
  }

  bar.style.display = 'none';
  return true;
};

// Glavred: accept-only bar, so remove it.
export const closeOrRejectGlavredCookies = () => {
  const banner = document
    .querySelector<HTMLDivElement>('.cookies .cookies__agree')
    ?.closest('.cookies');
  if (!banner) {
    return false;
  }
  banner.remove();
  return true;
};

export const closeOrRejectReactCookieConsent = () => {
  const declineBtn = document.getElementById('rcc-decline-button');
  if (declineBtn) {
    declineBtn.click();
    return true;
  }
  return false;
};

export const closeOrRejectCookiePolicyBanner = () => {
  const banner = document.querySelector<HTMLDivElement>('.cookie-policy-banner');
  if (!banner) {
    return false;
  }

  // Buttons are plain divs; "Essential Only" is the custom button without the border-none "Edit"
  const essentialBtn =
    Array.from(banner.querySelectorAll<HTMLElement>('.cookie-policy-banner-btn')).find(btn =>
      /essential|necessary|reject/i.test(btn.textContent ?? '')
    ) || banner.querySelector<HTMLElement>('.cookie-policy-banner-custom-btn:not(.border-none)');
  if (essentialBtn) {
    essentialBtn.click();
    return true;
  }

  banner.remove();
  return true;
};

export const closeOrRejectConsentModalCookieSettings = () => {
  const modal = document.querySelector<HTMLDivElement>('#cookieSettings.consent-modal');
  if (!modal) {
    return false;
  }

  const rejectBtn = document.getElementById('rejectAllButton');
  if (rejectBtn) {
    rejectBtn.click();
    return true;
  }

  modal.remove();
  document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
  document.body.classList.remove('modal-open');
  document.body.style.overflow = '';
  return true;
};

export const closeOrRejectInfomaniakRgpd = () => {
  const modal = getInfomaniakRgpdModal();
  if (!modal) {
    return false;
  }

  // The buttons have no attributes: "Accept all" then "Refuse" (label is localised)
  const buttons = Array.from(
    modal.querySelectorAll<HTMLButtonElement>('module-rgpd-body-component .buttons > button')
  );
  const refuseBtn =
    buttons.find(btn =>
      /refus|reject|decline|deny|ablehn|rifiut|rechaz/i.test(btn.textContent ?? '')
    ) || buttons[1];
  if (refuseBtn) {
    refuseBtn.click();
    return true;
  }

  document.querySelector('module-rgpd-component')?.remove();
  document.body.style.overflow = '';
  return true;
};
