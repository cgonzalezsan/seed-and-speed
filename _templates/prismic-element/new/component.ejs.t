---
to: packages/hyam-prismic/components/elements/HyamPrismic<%= elementName %>/HyamPrismic<%= elementName %>.tsx
---
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismic<%= elementName %>Styles,
} from "./styles";

export type HyamPrismic<%= elementName %>Props = {
  styles?: Partial<HyamPrismic<%= elementName %>Styles>;
  stylesReplace?: Partial<HyamPrismic<%= elementName %>Styles>;
};

const _HyamPrismic<%= elementName %> = (props: HyamPrismic<%= elementName %>Props) => {
  const styles = props.styles as HyamPrismic<%= elementName %>Styles;

  console.log("___ HyamPrismic<%= elementName %>", props);

  return (
    <div className={styles.container}>
      <%= elementName %>
    </div>
  );
};

export const HyamPrismic<%= elementName %> = withConfigure<
  HyamPrismic<%= elementName %>Props,
  HyamPrismic<%= elementName %>Styles
>({
  componentName: "HyamPrismic<%= elementName %>",
  Component: _HyamPrismic<%= elementName %>,
  moduleStyles,
  // moduleAnimationProps,
});
