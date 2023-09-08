const _ = require("lodash");
const getNextConfigFromPrismic = require("./config/getNextConfigFromPrismic");
const redirects = require("./data/redirects.json");

module.exports = async () => {
  const nextConfigFromPrismic = await getNextConfigFromPrismic();

  const nextConfig = _.merge(nextConfigFromPrismic, {
    async redirects() {
      return redirects;
    },
    reactStrictMode: true,
    i18n: {
      localeDetection: false,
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
  });

  console.log("next.config.js:", nextConfig);
  return nextConfig;
};
