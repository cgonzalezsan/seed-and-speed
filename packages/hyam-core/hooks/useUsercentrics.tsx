import { useRouter } from "next/router";

let __usercentricsLoaded = false;

const loadUsercentrics = function (locale: string) {
  if (__usercentricsLoaded) return;

  var scriptTag = document.createElement("script");
  scriptTag.id = "usercentrics-cmp";
  scriptTag.src = "https://app.usercentrics.eu/browser-ui/latest/loader.js";
  scriptTag.dataset.version = "preview";
  scriptTag.dataset.language = locale;
  scriptTag.dataset.settingsId = "S0AozriP4GPS69";
  scriptTag.async = true;

  document.getElementsByTagName("head")[0].appendChild(scriptTag);

  __usercentricsLoaded = true;
};

export const useUsercentrics = () => {
  const { locale = "en" } = useRouter();
  const [shortLocale] = locale.split("-");

  // Load usercentrics script tag with a delay to improve pagespeed
  // performance scores
  setTimeout(() => loadUsercentrics(shortLocale), 5000);
};
