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

const getResponsiveVideos = (
  body: VimeoBody,
  format: "mobile" | "desktop",
): ResponsiveVideos => {
  const files: VimeoFilesByRendition = {};

  _.each(body.files, (file: VimeoFile) => {
    files[file.rendition] = file;
  });

  // Notice that not all videos contain all rendetions, some videos uploaded
  // with a quality less that 1440p, for example, won't have a 1440px
  // rendition. Here we assign renditions to breakpoints with smaller
  // resultion fallbacks in case a rendition if missing.
  const xsVideo = files?.["360p"] || null;
  const smVieo = files?.["540p"] || xsVideo;
  const mdVideo = files?.["720p"] || smVieo;
  const lgVideo = files?.["1080p"] || mdVideo;
  const xlVideo = files?.["1440p"] || lgVideo;
  const xxlVideo = xlVideo;

  const xsPoster = body.pictures.sizes?.[3] || null;
  const smPoster = body.pictures.sizes?.[4] || xsPoster;
  const mdPoster = body.pictures.sizes?.[5] || smPoster;
  const lgPoster = body.pictures.sizes?.[6] || mdPoster;
  const xlPoster = body.pictures.sizes?.[7] || lgPoster;
  const xxlPoster = xlPoster;

  const info = { format };

  const responsiveVideos: ResponsiveVideos = {
    ssg: null,
    xs: { video: xsVideo, poster: xsPoster, info },
    sm: { video: smVieo, poster: smPoster, info },
    md: { video: mdVideo, poster: mdPoster, info },
    lg: { video: lgVideo, poster: lgPoster, info },
    xl: { video: xlVideo, poster: xlPoster, info },
    "2xl": { video: xxlVideo, poster: xxlPoster, info },
  };

  return responsiveVideos;
};

const fetchVimeo = async (
  videoId: string,
  format: "mobile" | "desktop",
): Promise<ResponsiveVideos> => {
  console.log("___ vimeo.js : fetchVimeo()", videoId);

  return new Promise((resolve, reject) =>
    client.request(
      {
        method: "GET",
        path: `/videos/${videoId}`,
      },
      (error: any, body: VimeoBody) => {
        if (error) {
          console.error("ERROR invalid videoId", videoId);
          reject(error);
        }

        resolve(getResponsiveVideos(body, format));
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

  for (let { node } of iterator) {
    const mobileId = node?.vimeo_video_id_mobile;
    const desktopId = node?.vimeo_video_id_desktop;
    const mobileNotCached = !cache?.[mobileId];
    const desktopNotCached = !cache?.[desktopId];

    if (mobileId) {
      // only fetch if not found in the cache
      if (mobileNotCached) cache[mobileId] = await fetchVimeo(mobileId, "mobile");

      // append vimeo file to parent node
      node.__vimeo_video_mobile = cache[mobileId];
    }

    if (desktopId) {
      // only fetch if not found in the cache
      if (desktopNotCached) cache[desktopId] = await fetchVimeo(desktopId, "desktop");

      // append vimeo file to parent node
      node.__vimeo_video_desktop = cache[desktopId];
    }
  }

  writeCache(cache);

  // unlock to let other processes access the the cache
  await lockfile.unlock(CACHE_PATH);
};

export const parseVimeoVideos = async (obj: any) => {
  const RETRY_TIMES = 20;
  const RETRY_WAIT = 2000;

  for (let i = 0; i < RETRY_TIMES; i++) {
    const isBusy = await lockfile.check(CACHE_PATH);

    if (isBusy) {
      console.log("___ vimeo.js : parseVimeoVideos() wait:", i);
      await sleep(RETRY_WAIT);
    } else {
      return _parseVimeoVideos(obj);
    }
  }
};
