---
to: packages/hyam-prismic/components/slices/HyamPrismicSlice<%= sliceName %>/HyamPrismicSlice<%= sliceName %>.tsx
---
import { <%= sliceName %>Slice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSlice<%= sliceName %>Styles,
} from "./styles";

export type HyamPrismicSlice<%= sliceName %>Props = {
  slice: <%= sliceName %>Slice;
  styles?: Partial<HyamPrismicSlice<%= sliceName %>Styles>;
  stylesReplace?: Partial<HyamPrismicSlice<%= sliceName %>Styles>;
};

const _HyamPrismicSlice<%= sliceName %> = (
  props: HyamPrismicSlice<%= sliceName %>Props
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSlice<%= sliceName %>Styles;

  console.log("___ HyamPrismicSlice<%= sliceName %>", slice);

  return (
    <div className={styles.container}>
      <%= sliceName %>
    </div>
  );
};

export const HyamPrismicSlice<%= sliceName %> = withConfigure<
  HyamPrismicSlice<%= sliceName %>Props,
  HyamPrismicSlice<%= sliceName %>Styles
>({
  componentName: "HyamPrismicSlice<%= sliceName %>",
  Component: _HyamPrismicSlice<%= sliceName %>,
  moduleStyles,
  // moduleAnimationProps,
});
