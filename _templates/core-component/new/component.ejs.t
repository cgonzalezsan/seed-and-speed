---
to: packages/hyam-core/components/Hyam<%= elementName %>/Hyam<%= elementName %>.tsx
---
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  Hyam<%= elementName %>Styles
} from "./styles";

export type Hyam<%= elementName %>Props = {
  styles?: Partial<Hyam<%= elementName %>Styles>;
  stylesReplace?: Partial<Hyam<%= elementName %>Styles>;
};

export const _Hyam<%= elementName %> = (props: Hyam<%= elementName %>Props) => {
  const styles = props.styles as Hyam<%= elementName %>Styles;

  console.log("___ Hyam<%= elementName %>", props);

  return (
    <div className={styles.container}>
      <%= elementName %>
    </div>
  );
};

export const Hyam<%= elementName %> = withConfigure<
  Hyam<%= elementName %>Props,
  Hyam<%= elementName %>Styles
>({
  componentName: "Hyam<%= elementName %>",
  Component: _Hyam<%= elementName %>,
  moduleStyles,
  // moduleAnimationProps,
});
