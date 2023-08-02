import cn from "classnames";
import { ReactNode } from "react";
import { HyamPrismicLink } from "hyam-prismic/components";
import { styles as moduleStyles, HyamPrismicButtonStyles } from "./styles";

import { withConfigure } from "hyam-core/utils/withConfigure";

export type HyamPrismicButtonProps = {
  children: ReactNode;
  field?: any;
  href?: string | null;
  styles?: Partial<HyamPrismicButtonStyles>;
  stylesReplace?: Partial<HyamPrismicButtonStyles>;
  variant?:
    | "Contained Button"
    | "Outline Button"
    | "Text Button"
    | "Contained Secondary Button"
    | null;
  variantTextShowArrow?: boolean;
  onClick?: () => void;
  buttonType?: "button" | "submit";
  rightIcon?: JSX.Element;
  customIcon?: JSX.Element;
  rightIconExternalLink?: JSX.Element;
};

const _HyamPrismicButton = (props: HyamPrismicButtonProps) => {
  const {
    children,
    field,
    href,
    variantTextShowArrow = true,
    onClick,
    buttonType = "button",
    rightIcon,
    customIcon,
  } = props;
  const variant = props.variant || "Contained Button";
  const styles = props.styles as HyamPrismicButtonStyles;
  console.log("___ but", variant);
  const styles_container = cn(
    {
      "Contained Button": cn(styles.container_contained),
      "Outline Button": styles.container_outline,
      "Text Button": styles.container_text,
      "Contained Secondary Button": styles.container_contained_secondary,
    }[variant],
    styles.container,
  );

  if (!children) return null;
  let icon = null;

  if (customIcon) {
    icon = customIcon;
  } else if (rightIcon) {
    icon = rightIcon;
  }

  return (
    <HyamPrismicLink
      onClick={onClick}
      href={href}
      field={field}
      className={styles.prismic_link_wrapper}
    >
      <button type={buttonType} className={styles_container}>
        {children}
        {icon && <span className={styles.right_icon_container}>{icon}</span>}
      </button>
    </HyamPrismicLink>
  );
};

export const HyamPrismicButton = withConfigure<
  HyamPrismicButtonProps,
  HyamPrismicButtonStyles
>({
  componentName: "HyamPrismicButton",
  Component: _HyamPrismicButton,
  moduleStyles,
});
