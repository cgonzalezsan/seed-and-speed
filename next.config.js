const _ = require("lodash");
const getNextConfigFromPrismic = require("./config/getNextConfigFromPrismic");

module.exports = async () => {
  const nextConfigFromPrismic = await getNextConfigFromPrismic();

  const nextConfig = _.merge(nextConfigFromPrismic, {
    reactStrictMode: true,
    i18n: {
      localeDetection: true,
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
