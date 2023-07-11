import cn from "classnames";
import { ReactNode } from "react";
import { HyamPrismicLink } from "hyam-prismic/components";
import { mergeStyles } from "hyam-core/utils";
import { styles as moduleStyles, HyamPrismicButtonStyles } from "./styles";
import ChevronRight from "hyam-core/svg/chevron-right-16px.svg";

type Defaults = {
  textColorContained?: "black" | "white";
};
type ConfigureProps = {
  styles?: Partial<HyamPrismicButtonStyles>;
  stylesReplace?: Partial<HyamPrismicButtonStyles>;
  defaults?: Defaults;
};
const config = {
  styles: moduleStyles,
  defaults: { textColorContained: "white" } as Defaults,
};
const configure = ({
  styles = {},
  stylesReplace = {},
  defaults = {},
}: ConfigureProps) => {
  config.styles = mergeStyles(moduleStyles, styles, stylesReplace, "HyamPrismicButton");
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicButtonProps = {
  children: ReactNode;
  field?: any;
  href?: string | null;
  styles?: Partial<HyamPrismicButtonStyles>;
  stylesReplace?: Partial<HyamPrismicButtonStyles>;
  variant?: "Contained Button" | "Outline Button" | "Text Button" | null;
  variantTextShowArrow?: boolean;
  onClick?: () => void;
  textColorContained?: "black" | "white";
  buttonType?: "button" | "submit";
};

export const HyamPrismicButton = (props: HyamPrismicButtonProps) => {
  const {
    children,
    field,
    href,
    styles: propsStyles = {},
    stylesReplace: propsStylesReplace = {},
    variantTextShowArrow = true,
    onClick,
    textColorContained = config.defaults.textColorContained,
    buttonType = "button",
  } = props;
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicButton",
  );
  const variant = props.variant || "Contained Button";

  const styles_container = cn(
    {
      "Contained Button": cn(
        styles.container_contained,
        textColorContained === "black" ? styles.text_black : styles.text_white,
      ),
      "Outline Button": styles.container_outline,
      "Text Button": styles.container_text,
    }[variant],
    styles.container,
  );

  const showArrow = variant === "Text Button" && variantTextShowArrow;

  if (!children) return null;

  return (
    <HyamPrismicLink
      onClick={onClick}
      href={href}
      field={field}
      className={styles.prismic_link_wrapper}
    >
      <button type={buttonType} className={styles_container}>
        {children}
        {showArrow ? <ChevronRight className={styles.chevron_icon} /> : null}
      </button>
    </HyamPrismicLink>
  );
};

HyamPrismicButton.configure = configure;
