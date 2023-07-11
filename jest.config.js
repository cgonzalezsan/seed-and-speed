// https://www.sanity.io/guides/testing-with-jest-and-puppeteer

module.exports = {
  // preset: "ts-jest",
  preset: "jest-puppeteer",
  globals: { URL: "http://localhost:3000/" },
  verbose: true,
  // testEnvironment: "node",
  // devDependencies: {
  //   jest: "^29.5.0",
  //   "jest-puppeteer": "^8.0.6",
  //   "jest-image-snapshot": "^6.1.0",
  //   puppeteer: "^19.8.2",
  // },
};

