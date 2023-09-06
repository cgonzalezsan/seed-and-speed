import { getUsercentricsServices } from "./useUsercentrics";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

const __loaded = {
  gtm: false,
  usercentrics: false,
};

declare global {
  interface Window {
    dataLayer: Record<string, any>[];
    gtag: (...args: any[]) => void;
    UC_UI: any;
  }
}

const isAllowedUsercentrics = () => {
  const servies = getUsercentricsServices();
  return !!servies?.["Google Tag Manager"];
};

const loadGtm = function () {
  if (__loaded.gtm) return;

  var scriptTag = document.createElement("script");
  scriptTag.src = `https://www.googletagmanager.com/gtag/js?id=${GTM_ID}`;
  scriptTag.async = true;

  document.getElementsByTagName("head")[0].appendChild(scriptTag);

  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args) => {
    // TODO check that gtag function works
    console.log("___ gtag", args);
    window.dataLayer.push(args);
  };
  window.gtag("js", new Date());

  window.gtag("config", "UA-143329571-9");

  __loaded.gtm = true;
};

export const useGtm = () => {
  console.log("___ useGtm", GTM_ID, __loaded);
  if (!GTM_ID || typeof window === "undefined" || __loaded.usercentrics) return;

  const handler = () => {
    if (isAllowedUsercentrics()) {
      console.log("___ useGtm - load");
      loadGtm();
    } else if (__loaded.gtm) {
      console.log("___ useGtm - removed, reload");
      window.location.reload();
    } else {
      console.log("___ useGtm - don't load");
    }
  };

  window.addEventListener("UC_UI_INITIALIZED", handler);
  window.addEventListener("UC_UI_CMP_EVENT", handler);

  __loaded.usercentrics = true;
};
