import { mergeStyles } from "hyam-core/utils";
import { styles as moduleStyles, HyamPrismicBadgeStyles } from "./styles";

type Defaults = {};
type ConfigureProps = {
  styles?: Partial<HyamPrismicBadgeStyles>;
  stylesReplace?: Partial<HyamPrismicBadgeStyles>;
  defaults?: Defaults;
};
const config = {
  styles: moduleStyles,
  defaults: {} as Defaults,
};
const configure = ({
  styles = {},
  stylesReplace = {},
  defaults = {},
}: ConfigureProps) => {
  config.styles = mergeStyles(moduleStyles, styles, stylesReplace);
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicBadgeProps = {
  styles?: Partial<HyamPrismicBadgeStyles>;
  stylesReplace?: Partial<HyamPrismicBadgeStyles>;
  label: string | null;
  color?: "Primary" | "Gray";
  onClick?: () => void;
};

export const HyamPrismicBadge = (props: HyamPrismicBadgeProps) => {
  const {
    styles: propsStyles = {},
    stylesReplace: propsStylesReplace = {},
    label,
    color = "Primary",
    onClick,
  } = props;
  const styles = mergeStyles(config.styles, propsStyles, propsStylesReplace);

  const styles_container = {
    Primary: styles.container_primary,
    Gray: styles.container_gray,
  }[color];

  const styles_label = {
    Primary: styles.label_primary,
    Gray: styles.label_gray,
  }[color];

  return (
    <div className={styles_container} onClick={onClick}>
      <span className={styles_label}>{label}</span>
    </div>
  );
};

HyamPrismicBadge.configure = configure;
