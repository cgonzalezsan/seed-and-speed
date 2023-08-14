import { BreakpointName } from "hyam-core/hooks/useBreakpoint";

export type VimeoFileRendition =
  | "240p"
  | "360p"
  | "540p"
  | "720p"
  | "1080p"
  | "1440p"
  | "4k"
  | "adaptive";

export type VimeoFilesByRendition = {
  "240p"?: VimeoFile;
  "360p"?: VimeoFile;
  "540p"?: VimeoFile;
  "720p"?: VimeoFile;
  "1080p"?: VimeoFile;
  "1440p"?: VimeoFile;
  "4k"?: VimeoFile;
  adaptive?: VimeoFile;
};

/**
 * https://developer.vimeo.com/api/reference/response/video-file
 */
export type VimeoFile = {
  quality: "sd" | "uhd" | "hd" | "hls";
  rendition: VimeoFileRendition;
  type: "video/mp4";
  width: number;
  height: number;
  link: string;
};

export type VimeoPoster = {
  width: number;
  height: number;
  link: string;
};

// https://developer.vimeo.com/api/reference/response/video
export type VimeoBody = {
  files: VimeoFile[];
  pictures: any;
};

export type ResponsiveVideo = {
  video: VimeoFile | null;
  poster: VimeoPoster;
  info: { format: "mobile" | "desktop" };
};

export type ResponsiveVideos = Record<VimeoFileRendition, ResponsiveVideo | null>;
