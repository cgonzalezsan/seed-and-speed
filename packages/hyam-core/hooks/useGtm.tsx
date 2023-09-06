import { getUsercentricsServices } from "./useUsercentrics";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

const __loaded = {
  gtm: false,
  usercentrics: false,
};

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

  const dataLayerTag = document.createElement("script");
  dataLayerTag.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){
      console.log('___ gtag', arguments);
      dataLayer.push(arguments);
    }
    gtag('js', new Date());

    gtag('config', '${GTM_ID}');
  `;
  document.getElementsByTagName("head")[0].appendChild(dataLayerTag);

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
