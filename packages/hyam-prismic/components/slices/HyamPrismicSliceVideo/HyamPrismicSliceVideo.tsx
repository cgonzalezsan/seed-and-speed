import { VideoSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSliceVideoStyles,
} from "./styles";
import { HyamPrismicVimeoVideo } from "hyam-prismic/components/elements";
import { ResponsiveVideos } from "hyam-prismic/scripts/vimeoTypes";

export type HyamPrismicSliceVideoProps = {
  slice: VideoSlice;
  styles?: Partial<HyamPrismicSliceVideoStyles>;
  stylesReplace?: Partial<HyamPrismicSliceVideoStyles>;
};

type PrimaryVimeos = {
  vimeo_data_desktop: ResponsiveVideos;
  vimeo_data_mobile: ResponsiveVideos;
};

const _HyamPrismicSliceVideo = (props: HyamPrismicSliceVideoProps) => {
  const { slice } = props;
  const { primary } = slice;
  const styles = props.styles as HyamPrismicSliceVideoStyles;

  const primaryVimeos = primary as any as PrimaryVimeos;

  return (
    <div className={styles.container}>
      <HyamPrismicVimeoVideo
        videoProps={{
          muted: true,
          autoPlay: true,
          loop: true,
        }}
        videoDesktop={primaryVimeos?.vimeo_data_desktop}
        videoMobile={primaryVimeos?.vimeo_data_mobile}
      />
    </div>
  );
};

export const HyamPrismicSliceVideo = withConfigure<
  HyamPrismicSliceVideoProps,
  HyamPrismicSliceVideoStyles
>({
  componentName: "HyamPrismicSliceVideo",
  Component: _HyamPrismicSliceVideo,
  moduleStyles,
  // moduleAnimationProps,
});
