import { IFrameSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { styles as moduleStyles, HyamPrismicSliceIFrameStyles } from "./styles";

export type HyamPrismicSliceIFrameProps = {
  slice: IFrameSlice;
  styles?: Partial<HyamPrismicSliceIFrameStyles>;
  stylesReplace?: Partial<HyamPrismicSliceIFrameStyles>;
};

const _HyamPrismicSliceIFrame = (props: HyamPrismicSliceIFrameProps) => {
  const {
    slice: { primary },
  } = props;

  const styles = props.styles as HyamPrismicSliceIFrameStyles;

  return (
    <div className={styles.container}>
      <iframe
        src={primary.iframe_url || ""}
        title={primary.iframe_title || ""}
        width="100%"
        height="100%"
      ></iframe>
    </div>
  );
};

export const HyamPrismicSliceIFrame = withConfigure<
  HyamPrismicSliceIFrameProps,
  HyamPrismicSliceIFrameStyles
>({
  componentName: "HyamPrismicSliceIFrame",
  Component: _HyamPrismicSliceIFrame,
  moduleStyles,
});
