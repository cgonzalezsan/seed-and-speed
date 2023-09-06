const _ = require("lodash");
const lockfile = require("proper-lockfile");
const fs = require("fs");
const RecursiveIterator = require("recursive-iterator");
const Vimeo = require("@vimeo/vimeo").Vimeo;

const sleep = (delay: number) => new Promise((resolve) => setTimeout(resolve, delay));

import {
  VimeoBody,
  ResponsiveVideos,
  VimeoFile,
  VimeoFilesByRendition,
} from "./vimeoTypes";

const client = new Vimeo(
  process.env.VIMEO_CLIENT_ID || "",
  process.env.VIMEO_CLIENT_SECRET || "",
  process.env.VIMEO_ACCESS_TOKEN || "",
);

/** true if at least one vimeo env var is not defined */
const envVarsNotDefined =
  !process.env.VIMEO_CLIENT_ID ||
  !process.env.VIMEO_CLIENT_SECRET ||
  !process.env.VIMEO_ACCESS_TOKEN;

/** Cache vimeo results to avoid fetching the same video more than once */
const CACHE_PATH = "./data/vimeoCache.json";

const readCache = () => {
  if (!fs.existsSync(CACHE_PATH)) {
    fs.writeFileSync(CACHE_PATH, JSON.stringify({}), "utf8");
  }

  const fileRaw = fs.readFileSync(CACHE_PATH);
  const fileObj = JSON.parse(fileRaw);

  return fileObj;
};

const writeCache = (obj: any) => {
  fs.writeFileSync(CACHE_PATH, JSON.stringify(obj, null, 2), "utf8");
};

// Just to check what the actual renditions are because 1440p for example is
// not listed in Vimeo's docs but we're getting this value when fetching
const __logRenditions: Record<string, boolean> = {};

const getResponsiveVideos = (
  body: VimeoBody,
  format: "mobile" | "desktop",
): ResponsiveVideos => {
  const files: VimeoFilesByRendition = {};

  _.each(body.files, (file: VimeoFile) => {
    files[file.rendition] = file;
    __logRenditions[file.rendition] = true;
  });

  // some rendition can be missing, add fallbacks here
  const _240p = files?.["240p"] || files?.["360p"] || null;
  const _360p = files?.["360p"] || files?.["540p"] || _240p;
  const _540p = files?.["540p"] || _360p;
  const _720p = files?.["720p"] || _540p;
  const _1080p = files?.["1080p"] || _720p;
  const _1440p = files?.["1440p"] || _1080p;
  const _4k = files?.["4k"] || _1440p;
  const _adaptive = files?.adaptive || null;

  // pictures.sizes pictures always have 16:9 aspect ratios...
  // using base_link for all poster images until we find a better solution
  //
  // const xsPoster = body.pictures.sizes?.[3] || null;
  // const smPoster = body.pictures.sizes?.[4] || xsPoster;
  // const mdPoster = body.pictures.sizes?.[5] || smPoster;
  // const lgPoster = body.pictures.sizes?.[6] || mdPoster;
  // const xlPoster = body.pictures.sizes?.[7] || lgPoster;
  // const xxlPoster = body.pictures.sizes?.[8] || xlPoster;

  const xsPoster = { link: body.pictures.base_link || null } as any;
  const smPoster = xsPoster;
  const mdPoster = xsPoster;
  const lgPoster = xsPoster;
  const xlPoster = xsPoster;
  const xxlPoster = xsPoster;

  const info = { format };

  return {
    "240p": { video: _240p, poster: xsPoster, info },
    "360p": { video: _360p, poster: smPoster, info },
    "540p": { video: _540p, poster: mdPoster, info },
    "720p": { video: _720p, poster: lgPoster, info },
    "1080p": { video: _1080p, poster: xlPoster, info },
    "1440p": { video: _1440p, poster: xxlPoster, info },
    "4k": { video: _4k, poster: xxlPoster, info },
    adaptive: { video: _adaptive, poster: xlPoster, info },
  };
};

const fetchVimeo = async (
  videoId: string,
  device: "mobile" | "desktop",
): Promise<ResponsiveVideos> => {
  return new Promise((resolve, reject) =>
    client.request(
      {
        method: "GET",
        path: `/videos/${videoId}`,
      },
      (error: any, body: VimeoBody) => {
        if (error) {
          console.error("Failed Vimeo fetch for videoId:", videoId, error);
          reject(error);
        }

        resolve(getResponsiveVideos(body, device));
      },
    ),
  );
};

/**
 * Parses any object recursively looking for vimeo_video_id_mobile and
 * vimeo_video_id_desktop keys. For all found keys, it appends the vimeo video
 * files to the parent node.
 *
 * This function also caches the Vimeo fetched video files. It is important to
 * cache Vimeo results since Vimeo API has a request rate limit which is easy
 * to reach when building SSG sites.
 */
const _parseVimeoVideos = async (obj: any) => {
  // use a lock so only one process can access the cache at any given time
  await lockfile.lock(CACHE_PATH);

  // NOTE: We can add an await sleep(time) function here if we're exceeding
  // Vimeo's API request limits

  const cache = readCache();

  // https://github.com/nervgh/recursive-iterator/wiki/Options
  const iterator = new RecursiveIterator(
    obj,
    0, // tree traveral vertial
    true, // ignore circular reference
    10, // max depth
  );

  for (let { node, path } of iterator) {
    const key = _.last(path);

    // keys should have the following naming convention to be parsed:
    //   <name (optional)>_vimeo_id_<desktop or mobile>, examples:
    //   "some_name_vimeo_id_mobile", "vimeo_id_desktop"
    const keyMatch = key.match(/(.*)(vimeo_id_)(.*)/);
    const device: "mobile" | "desktop" = keyMatch?.[3];

    // not vimeo id key, ignore
    if (device !== "mobile" && device !== "desktop") continue;

    const name: string = keyMatch?.[1];
    const parentPath = _.dropRight(path);
    const parent = _.get(obj, parentPath);
    const dataKey = name + "vimeo_data_" + device;
    const vimeoId: string = node;

    if (!parent?.[key]) {
      console.log("\nmissing vimeo id:", obj?.type, obj?.uid, path);
      continue;
    }

    console.log("\nvimeoId         :", vimeoId);
    console.log("device          :", device);
    console.log("dataKey         :", dataKey);

    // only fetch if not found in the cache
    if (!cache?.[vimeoId]) {
      console.log("not in cache    :", vimeoId);
      cache[vimeoId] = await fetchVimeo(vimeoId, device);
    } else {
      console.log("found in cache  :", vimeoId);
    }

    // append vimeo file to parent node
    parent[dataKey] = cache[vimeoId];
  }

  console.log(""); // empty line break
  writeCache(cache);

  if (!_.isEmpty(__logRenditions)) {
    console.log("Vimeo renditions", __logRenditions);
  }

  // unlock to let other processes access the the cache
  await lockfile.unlock(CACHE_PATH);
};

export const parseVimeoVideos = async (obj: any) => {
  if (envVarsNotDefined) {
    throw new Error("Vimeo env vars not defined");
  }

  const RETRY_TIMES = 20;
  const RETRY_WAIT = 2000;

  for (let i = 0; i < RETRY_TIMES; i++) {
    console.log("vimeo.js : parseVimeoVideos() before isBusy", i);
    const isBusy = await lockfile.check(CACHE_PATH);
    console.log("vimeo.js : parseVimeoVideos() after isBusy", isBusy, i);

    if (isBusy) {
      console.log("vimeo.js : parseVimeoVideos() wait:", i);
      await sleep(RETRY_WAIT);
    } else {
      console.log("vimeo.js : parseVimeoVideos() no wait:", i);
      const returnVoid = await _parseVimeoVideos(obj);
      return returnVoid;
    }
  }
};
