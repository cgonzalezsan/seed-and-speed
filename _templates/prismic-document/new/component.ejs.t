---
to: packages/hyam-prismic/components/documents/HyamPrismicDocument<%= documentName %>/HyamPrismicDocument<%= documentName %>.tsx
---
import { <%= documentName %>Document } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicDocument<%= documentName %>Styles,
} from "./styles";

export type HyamPrismicDocument<%= documentName %>Props = {
  document: <%= documentName %>Document;
  styles?: Partial<HyamPrismicDocument<%= documentName %>Styles>;
  stylesReplace?: Partial<HyamPrismicDocument<%= documentName %>Styles>;
};

const _HyamPrismicDocument<%= documentName %> = (
  props: HyamPrismicDocument<%= documentName %>Props
) => {
  const styles = props.styles as HyamPrismicDocument<%= documentName %>Styles;

  console.log("___ HyamPrismicDocument<%= documentName %>", props);

  return (
    <div className={styles.container}>
      <%= documentName %>
    </div>
  );
};

export const HyamPrismicDocument<%= documentName %> = withConfigure<
  HyamPrismicDocument<%= documentName %>Props,
  HyamPrismicDocument<%= documentName %>Styles
>({
  componentName: "HyamPrismicDocument<%= documentName %>",
  Component: _HyamPrismicDocument<%= documentName %>,
  moduleStyles,
  // moduleAnimationProps,
});
