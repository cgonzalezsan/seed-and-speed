const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

let __gtmLoaded = false;

declare global {
  interface Window {
    dataLayer: Record<string, any>[];
    gtag: (...arguments: any[]) => void;
  }
}

const loadGtm = function () {
  if (__gtmLoaded) return;
  if (typeof window === "undefined") return;

  var scriptTag = document.createElement("script");
  scriptTag.src = `https://www.googletagmanager.com/gtag/js?id=${GTM_ID}`;
  scriptTag.async = true;

  document.getElementsByTagName("head")[0].appendChild(scriptTag);

  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args) => {
    window.dataLayer.push(args);
  };
  window.gtag("js", new Date());

  window.gtag("config", "UA-143329571-9");

  __gtmLoaded = true;
};

export const useGtm = () => {
  // quietly ignore if GTM_ID env var is not defined
  if (!GTM_ID) return;
};
