/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www." + process.env.NEXT_PUBLIC_DOMAIN_URL,
  generateRobotsTxt: true,
  exclude: ["/slice-simulator"],

  // ...other options
  // https://www.npmjs.com/package/next-sitemap
};
