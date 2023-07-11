import { withConfigure } from "hyam-core/utils/withConfigure";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { styles as moduleStyles, HyamPrismicToggleStyles } from "./styles";

export type HyamPrismicToggleProps = {
  styles?: Partial<HyamPrismicToggleStyles>;
  stylesReplace?: Partial<HyamPrismicToggleStyles>;
  label?: string | null;
  error?: FieldError;
  register?: UseFormRegisterReturn;
};

const _HyamPrismicToggle = (props: HyamPrismicToggleProps) => {
  const styles = props.styles as HyamPrismicToggleStyles;
  const { error, register, label } = props;

  return (
    <div className={styles.container}>
      <label className={styles.toggle_container}>
        <input type="checkbox" className={styles.checkbox} {...register} />
        <div className={styles.toggle}></div>
      </label>
      <span className={styles.label}>{label}</span>
      {error && <div className={styles.error_message}>{error.message}</div>}
    </div>
  );
};

export const HyamPrismicToggle = withConfigure<
  HyamPrismicToggleProps,
  HyamPrismicToggleStyles
>({
  componentName: "HyamPrismicToggle",
  Component: _HyamPrismicToggle,
  moduleStyles,
});
