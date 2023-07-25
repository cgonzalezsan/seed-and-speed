import { HorizontalDividerSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSliceHorizontalDividerStyles,
} from "./styles";

export type HyamPrismicSliceHorizontalDividerProps = {
  slice: HorizontalDividerSlice;
  styles?: Partial<HyamPrismicSliceHorizontalDividerStyles>;
  stylesReplace?: Partial<HyamPrismicSliceHorizontalDividerStyles>;
};

const _HyamPrismicSliceHorizontalDivider = (
  props: HyamPrismicSliceHorizontalDividerProps
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceHorizontalDividerStyles;

  console.log("___ HyamPrismicSliceHorizontalDivider", slice);

  return (
    <div className={styles.container}>
      <hr className={styles.divider}/>
    </div>
  );
};

export const HyamPrismicSliceHorizontalDivider = withConfigure<
  HyamPrismicSliceHorizontalDividerProps,
  HyamPrismicSliceHorizontalDividerStyles
>({
  componentName: "HyamPrismicSliceHorizontalDivider",
  Component: _HyamPrismicSliceHorizontalDivider,
  moduleStyles,
  // moduleAnimationProps,
});
