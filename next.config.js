const redirects = require("./data/redirects.json");

module.exports = async () => {
  const nextConfig = {
    async redirects() {
      return redirects;
    },
    reactStrictMode: true,
    i18n: {
      localeDetection: false,
    },
    i18n: {
      locales: ["de", "en-gb"],
      defaultLocale: "en-gb",
      localeDetection: false,
    },
    images: {
      loader: "imgix",
      path: "",
    },
    webpack: (config) => {
      config.module.rules.push({
        test: /\.svg$/,
        use: ["@svgr/webpack"],
      });
      config.module.rules.push({
        test: /\.html$/i,
        loader: "html-loader",
      });
      config.resolve.fallback = { fs: false };

      return config;
    },
  };

  console.log("next.config.js:", nextConfig);
  return nextConfig;
};
