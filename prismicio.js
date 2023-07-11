// import * as prismic from "@prismicio/client";
// import * as prismicNext from "@prismicio/next";
// import sm from "./sm.json";

const prismic = require("@prismicio/client");
const prismicNext = require("@prismicio/next");
const sm = require("./sm.json");

/**
 * The project's Prismic repository name.
 */
const repositoryName = prismic.getRepositoryName(sm.apiEndpoint);

/** @type {prismic.ClientConfig['routes']} **/
const routes = [
  {
    type: "home_page",
    path: "/",
  },
  {
    type: "page",
    path: "/:uid",
  },
  {
    type: "blog_post",
    path: "/blog/:uid",
  },
  {
    type: "job_post",
    path: "/jobs/:uid",
  },
  {
    type: "case_study",
    path: "/case-studies/:uid",
  },
];

/**
 * Creates a Prismic client for the project's repository. The client is used to
 * query content from the Prismic API.
 *
 * @param config {prismicNext.CreateClientConfig} - Configuration for the Prismic client.
 */
const createClient = (config = {}) => {
  const client = prismic.createClient(sm.apiEndpoint, { routes, ...config });

  prismicNext.enableAutoPreviews({
    client,
    previewData: config.previewData,
    req: config.req,
  });

  return client;
};

module.exports = { repositoryName, createClient };
