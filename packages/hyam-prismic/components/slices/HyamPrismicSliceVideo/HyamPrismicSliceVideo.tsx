import { VideoSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSliceVideoStyles,
} from "./styles";

export type HyamPrismicSliceVideoProps = {
  slice: VideoSlice;
  styles?: Partial<HyamPrismicSliceVideoStyles>;
  stylesReplace?: Partial<HyamPrismicSliceVideoStyles>;
};

const _HyamPrismicSliceVideo = (props: HyamPrismicSliceVideoProps) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceVideoStyles;

  // console.log("___ HyamPrismicSliceVideo", slice);

  return <div className={styles.container}>Video</div>;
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
