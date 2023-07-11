---
to: src/components/slices/ClientPrismicSlice<%= sliceName %>/ClientPrismicSlice<%= sliceName %>.tsx
---
import { <%= sliceName %>Slice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSlice<%= sliceName %>Styles,
} from "./styles";

export type ClientPrismicSlice<%= sliceName %>Props = {
  slice: <%= sliceName %>Slice;
  styles?: Partial<ClientPrismicSlice<%= sliceName %>Styles>;
  stylesReplace?: Partial<ClientPrismicSlice<%= sliceName %>Styles>;
};

const _ClientPrismicSlice<%= sliceName %> = (
  props: ClientPrismicSlice<%= sliceName %>Props
) => {
  const { slice } = props;
  const styles = props.styles as ClientPrismicSlice<%= sliceName %>Styles;

  console.log("___ ClientPrismicSlice<%= sliceName %>", slice);

  return (
    <div className={styles.container}>
      <%= sliceName %>
    </div>
  );
};

export const ClientPrismicSlice<%= sliceName %> = withConfigure<
  ClientPrismicSlice<%= sliceName %>Props,
  ClientPrismicSlice<%= sliceName %>Styles
>({
  componentName: "ClientPrismicSlice<%= sliceName %>",
  Component: _ClientPrismicSlice<%= sliceName %>,
  moduleStyles,
  // moduleAnimationProps,
});
