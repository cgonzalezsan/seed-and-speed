import { useRouter } from "next/router";
import { styles as moduleStyles, HyamPrismicLangSwitchButtonStyles } from "./styles";
import { dispatchEvent } from "hyam-core/utils/eventTarget";
import Globe from "hyam-core/svg/globe-24px.svg";
import { withConfigure } from "hyam-core/utils/withConfigure";

export type HyamPrismicLangSwitchButtonProps = {
  styles?: Partial<HyamPrismicLangSwitchButtonStyles>;
};

const _HyamPrismicLangSwitchButton = (props: HyamPrismicLangSwitchButtonProps) => {
  const styles = props.styles as HyamPrismicLangSwitchButtonStyles;

  const { locale = "en" } = useRouter();
  const localeLabel = locale.split("-")[0].toUpperCase();

  return (
    <div
      className={styles.container}
      onClick={() => dispatchEvent({ name: "show_language_switch_modal" })}
    >
      <Globe className={styles.icon} />
      <div className={styles.label}>{localeLabel}</div>
    </div>
  );
};

export const HyamPrismicLangSwitchButton = withConfigure<
  HyamPrismicLangSwitchButtonProps,
  HyamPrismicLangSwitchButtonStyles
>({
  componentName: "HyamPrismicLangSwitchButton",
  Component: _HyamPrismicLangSwitchButton,
  moduleStyles,
});
