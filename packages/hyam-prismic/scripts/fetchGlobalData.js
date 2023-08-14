const { createClient } = require("../../../prismicio");
const _ = require("lodash");
const fs = require("fs");
const csvtojson = require("csvtojson");

const getLocaleCsv = async () => {
  return new Promise((resolve, reject) => {
    csvtojson()
      .fromFile("./packages/hyam-core/data/locale.csv")
      .then((jsonObj) => {
        const localeJson = { en: {}, de: {} };
        _.each(jsonObj, (entry) => {
          if (entry.EN) {
            localeJson.en[entry.ID] = entry.EN;
          }
          if (entry.DE) {
            localeJson.de[entry.ID] = entry.DE;
          }
          if (entry.ES) {
            localeJson.es[entry.ID] = entry.ES;
          }
        });
        resolve(localeJson);
      });
  });
};

const getSingle = async (client, documentType) => {
  try {
    const data = await client.getSingle(documentType);
    return data;
  } catch {
    console.log("fetchGlobalData.js : getSingle() Cannot find", documentType);
    return {};
  }
};

const getSingleMultiLang = async (client, documentType, all_languages) => {
  const docs = {};

  try {
    for (let i = 0; i < all_languages.length; i++) {
      const lang = all_languages[i];
      const langShort = lang.split("-")[0];

      console.log("fetchGlobalData.js : getSingle()", documentType, lang);
      const doc = await client.getSingle(documentType, { lang });
      docs[langShort] = doc;
    }

    return docs;
  } catch {
    console.log("fetchGlobalData.js : getSingleMultiLang() Cannot find", documentType);
    return docs;
  }
};

const fetchLocaleConfig = async (client, all_languages) => {
  const locale_config = await getSingleMultiLang(client, "locale_config", all_languages);

  const localeCsv = await getLocaleCsv();

  return _.merge(
    localeCsv,
    _.mapValues(locale_config, (l) => l.data),
  );
};

const fetchLanguages = async (client) => {
  const home_page = await client.getSingle("home_page");
  const default_language = home_page.lang;
  const alternate_languages = _.map(home_page.alternate_languages, (doc) => doc.lang);
  const all_languages = _.uniq([default_language, ...alternate_languages]);

  return { default_language, alternate_languages, all_languages };
};

const fetchIubendaDocuments = async (policyId) => {
  const privacyPolicy = await (
    await fetch(`https://www.iubenda.com/api/privacy-policy/${policyId}/only-legal`)
  ).json();

  const cookiePolicy = await (
    await fetch(`https://www.iubenda.com/api/privacy-policy/${policyId}/cookie-policy`)
  ).json();

  const termsAndConditions = await (
    await fetch(`https://www.iubenda.com/api/terms-and-conditions/${policyId}`)
  ).json();

  return {
    "Privacy Policy": privacyPolicy?.content,
    "Cookie Policy": cookiePolicy?.content,
    "Terms and Conditions": termsAndConditions?.content,
  };
};

const fetchIubendaDocumentsAllLangs = async (all_languages, site_config) => {
  const documents = {};

  for (let i = 0; i < all_languages.length; i++) {
    const lang = all_languages[i];
    const langShort = lang.split("-")[0];
    const iubenda_cookie_policy_id = site_config?.[langShort]?.iubenda_cookie_policy_id;

    if (!iubenda_cookie_policy_id) {
      console.log("WARNING: Missing iubenda_cookie_policy_id", langShort);
    } else {
      documents[langShort] = await fetchIubendaDocuments(iubenda_cookie_policy_id);
    }
  }

  return documents;
};

const fetchLinkedInPosts = async () => {
  // TODO move URL to env var or prismic
  const URL = "https://data.accentapi.com/feed/176910.json?no_cache=20230807224924";

  const options = {
    method: "GET",
  };

  const response = await fetch(URL, options);

  return response.json();
};

const fetchGlobalData = async () => {
  const client = createClient();

  const { default_language, all_languages, alternate_languages } = await fetchLanguages(
    client,
  );
  const footer = await getSingleMultiLang(client, "footer", all_languages);
  const footer_simple = await getSingleMultiLang(client, "footer_simple", all_languages);
  const nav_bar = await getSingleMultiLang(client, "nav_bar", all_languages);
  const locale_config = await fetchLocaleConfig(client, all_languages);
  const site_config = await getSingleMultiLang(client, "site_config", all_languages);
  const site_config_data = _.mapValues(site_config, ({ data }) => data);

  const globalData = {
    footer,
    footer_simple,
    nav_bar,
    default_language,
    alternate_languages,
    all_languages,
    locale_config,
    site_config: site_config_data,
  };

  // make ./data directory if it doesn't exist
  if (!fs.existsSync("./data")) {
    fs.mkdirSync("./data");
  }

  // Save globalData to JSON file
  fs.writeFile(
    "./data/globalData.json",
    JSON.stringify(globalData, null, 2),
    "utf8",
    (err) => {
      if (err) {
        console.error(err);
      }
    },
  );

  const iubendaDocuments = await fetchIubendaDocumentsAllLangs(
    all_languages,
    site_config_data,
  );

  // Save iubendaDocuments to JSON file
  fs.writeFile(
    "./data/iubendaDcuments.json",
    JSON.stringify(iubendaDocuments, null, 2),
    "utf8",
    (err) => {
      if (err) {
        console.error(err);
      }
    },
  );

  const linkedInPosts = await fetchLinkedInPosts();
  fs.writeFile(
    "./data/linkedInPosts.json",
    JSON.stringify(linkedInPosts, null, 2),
    "utf8",
    (err) => {
      if (err) {
        console.error(err);
      }
    },
  );

  fs.writeFileSync("./data/vimeoCache.json", JSON.stringify({}, null, 2));
};

fetchGlobalData();
