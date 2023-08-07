import { styles as moduleStyles, HyamPrismicBadgeStyles } from "./styles";
import { withConfigure } from "hyam-core/utils/withConfigure";

export type HyamPrismicBadgeProps = {
  styles?: Partial<HyamPrismicBadgeStyles>;
  stylesReplace?: Partial<HyamPrismicBadgeStyles>;
  label?: string | number | null;
  color?: "Primary" | "Gray";
  onClick?: () => void;
};

const _HyamPrismicBadge = (props: HyamPrismicBadgeProps) => {
  const { label, color = "Primary", onClick } = props;

  const styles = props.styles as HyamPrismicBadgeStyles;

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

export const HyamPrismicBadge = withConfigure<
  HyamPrismicBadgeProps,
  HyamPrismicBadgeStyles
>({
  componentName: "HyamPrismicBadge",
  Component: _HyamPrismicBadge,
  moduleStyles,
});
