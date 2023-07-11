import _ from "lodash";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { styles as moduleStyles, HyamPrismicSelectStyles } from "./styles";
import ChevronDown from "hyam-core/svg/chevron-down-16px.svg";

export type HyamPrismicSelectProps = {
  styles?: Partial<HyamPrismicSelectStyles>;
  label?: string | null;
  error?: FieldError;
  register?: UseFormRegisterReturn;
  options: { value: string; label: string }[];
};

const _HyamPrismicSelect = (props: HyamPrismicSelectProps) => {
  const styles = props.styles as HyamPrismicSelectStyles;
  const { label, register, error, options } = props;

  return (
    <div className={styles.container}>
      <label className={styles.label}>{label}</label>
      <div className={styles.select_container}>
        <select className={styles.select} {...register}>
          {_.map(options, ({ value, label }, index) => {
            return (
              <option key={index} value={value}>
                {label}
              </option>
            );
          })}
        </select>
        <div className={styles.select_arrow}>
          <ChevronDown />
        </div>
      </div>
      {error && <div className={styles.error_message}>{error.message}</div>}
    </div>
  );
};

export const HyamPrismicSelect = withConfigure<
  HyamPrismicSelectProps,
  HyamPrismicSelectStyles
>({
  componentName: "HyamPrismicSelect",
  Component: _HyamPrismicSelect,
  moduleStyles,
});
