const csv = require("csvtojson");
const fs = require("fs");
const { sortBy } = require("lodash");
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
    // ignore if source is the same as destination
    if (rule[0] === rule[1]) return;

    // remove trailing "/" example: "/some-slug/" => "/some-slug"
    const source = rule[0].replace(/\/$/, "");
    const destination = rule[1].replace(/\/$/, "");

    // ignore empty sources or destinations
    if (source.length < 1 || destination.length < 1) return;

    redirectsJson.push({
      source,
      destination,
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
