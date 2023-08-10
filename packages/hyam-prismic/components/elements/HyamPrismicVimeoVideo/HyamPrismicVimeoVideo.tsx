import { DetailedHTMLProps, VideoHTMLAttributes, useMemo } from "react";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicVimeoVideoStyles,
} from "./styles";
import { useBreakpoint } from "hyam-core/hooks/useBreakpoint";
import { ResponsiveVideos, ResponsiveVideo } from "hyam-prismic/scripts/vimeoTypes";
import _ from "lodash";
import cn from "classnames";

type DataWithVimeo = {
  vimeo_video_id_mobile?: string | null;
  vimeo_video_id_desktop?: string | null;
  __vimeo_video_mobile?: ResponsiveVideos;
  __vimeo_video_desktop?: ResponsiveVideos;
};

export type HyamPrismicVimeoVideoProps = {
  styles?: Partial<HyamPrismicVimeoVideoStyles>;
  stylesReplace?: Partial<HyamPrismicVimeoVideoStyles>;
  data: DataWithVimeo;
  videoProps?: DetailedHTMLProps<VideoHTMLAttributes<HTMLVideoElement>, HTMLVideoElement>;
};

// Media queries are not supported on html video.
// Because of this we need a JS alternative:
// https://stackoverflow.com/questions/25907930/chrome-not-respecting-video-source-inline-media-queries
const useVimeoVideo = (data: DataWithVimeo): ResponsiveVideo | "ssg" => {
  const breakpoint = useBreakpoint();

  if (typeof window === "undefined" || breakpoint === "ssg") return "ssg";

  const mobile = data?.__vimeo_video_mobile;
  const desktop = data?.__vimeo_video_desktop;

  const xs = mobile?.xs || desktop?.xs;
  const sm = mobile?.sm || desktop?.sm || xs;
  const md = mobile?.md || desktop?.md || sm;
  const lg = desktop?.lg || desktop?.md;
  const xl = desktop?.xl || lg;
  const xxl = desktop?.["2xl"] || xl;

  const video = { xs, sm, md, lg, xl, "2xl": xxl }?.[breakpoint];

  return video as ResponsiveVideo;
};

const useLog = (vimeo: ResponsiveVideo | "ssg") => {
  const v = vimeo as ResponsiveVideo;

  useMemo(() => {
    if (!v?.video?.rendition) return;

    console.log(
      "___ video:",
      v?.video?.rendition,
      "- image:",
      v?.poster?.width,
      "x",
      v?.poster?.height,
      "- format:",
      v?.info?.format,
      "\n",
      v,
    );
  }, [v?.video?.rendition]);
};

const _HyamPrismicVimeoVideo = (props: HyamPrismicVimeoVideoProps) => {
  const styles = props.styles as HyamPrismicVimeoVideoStyles;
  const { videoProps, data } = props;

  const vimeo = useVimeoVideo(data);
  useLog(vimeo);

  if (vimeo === "ssg")
    return <div className={cn(styles.container, styles.container_ssg)} />;

  const { video, poster } = vimeo;

  return (
    <video
      className={styles.container}
      {...videoProps}
      poster={poster.link}
      src={video?.link}
    ></video>
  );
};

export const HyamPrismicVimeoVideo = withConfigure<
  HyamPrismicVimeoVideoProps,
  HyamPrismicVimeoVideoStyles
>({
  componentName: "HyamPrismicVimeoVideo",
  Component: _HyamPrismicVimeoVideo,
  moduleStyles,
  // moduleAnimationProps,
});
