const csv = require("csvtojson");
const fs = require("fs");
const _ = require("lodash");

const generateRedirects = async () => {
  let redirectsCsv = [];

  try {
    redirectsCsv = await csv({
      output: "csv",
    }).fromFile("./redirects.csv");
  } catch {
    console.log("WARNING: check that ./redirects.csv exists and is valid");
  }

  let redirectsJson = [];

  _.each(redirectsCsv, (rule) => {
    // do some cleanup as the csv might be messy
    if (rule[0] === rule[1]) return;

    redirectsJson.push({
      source: rule[0],
      destination: rule[1],
      permanent: true,
    });
  });

  // Save globalData to JSON file
  fs.writeFile(
    "./data/redirects.json",
    JSON.stringify(redirectsJson, null, 2),
    "utf8",
    (err) => {
      if (err) {
        console.error(err);
      }
    },
  );
};

generateRedirects();
