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

export type HyamPrismicVimeoVideoProps = {
  styles?: Partial<HyamPrismicVimeoVideoStyles>;
  stylesReplace?: Partial<HyamPrismicVimeoVideoStyles>;
  videoMobile?: ResponsiveVideos;
  videoDesktop?: ResponsiveVideos;
  videoProps?: DetailedHTMLProps<VideoHTMLAttributes<HTMLVideoElement>, HTMLVideoElement>;
};

// Media queries are not supported on html video.
// Because of this we need a JS alternative:
// https://stackoverflow.com/questions/25907930/chrome-not-respecting-video-source-inline-media-queries
const useVimeoVideo = (
  desktop?: ResponsiveVideos,
  mobile?: ResponsiveVideos,
): ResponsiveVideo | "ssg" => {
  const breakpoint = useBreakpoint();

  if (typeof window === "undefined" || breakpoint === "ssg") return "ssg";

  const xs = mobile?.["720p"] || desktop?.["720p"];
  const sm = mobile?.["720p"] || desktop?.["720p"] || xs;
  const md = mobile?.["1080p"] || desktop?.["1080p"] || sm;
  const lg = desktop?.["1080p"];
  const xl = desktop?.["1440p"];
  const xxl = desktop?.["4k"];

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
  const { videoProps, videoMobile, videoDesktop } = props;

  const vimeo = useVimeoVideo(videoDesktop, videoMobile);
  useLog(vimeo);

  if (vimeo === "ssg")
    return <div className={cn(styles.container, styles.container_ssg)} />;

  if (!vimeo?.video) return <div>HyamPrismicVimeoVideo: Missing data</div>;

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
