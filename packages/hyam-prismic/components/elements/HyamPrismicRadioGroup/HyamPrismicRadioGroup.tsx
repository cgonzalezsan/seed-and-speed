import _ from "lodash";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { useMemo } from "react";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { styles as moduleStyles, HyamPrismicRadioGroupStyles } from "./styles";
import { nanoid } from "nanoid";

export type HyamPrismicRadioGroupProps = {
  styles?: Partial<HyamPrismicRadioGroupStyles>;
  stylesReplace?: Partial<HyamPrismicRadioGroupStyles>;
  name: string;
  options: { value: string; label: string }[];
  register?: UseFormRegisterReturn;
  error?: FieldError;
  label?: string | null;
};

const _HyamPrismicRadioGroup = (props: HyamPrismicRadioGroupProps) => {
  const styles = props.styles as HyamPrismicRadioGroupStyles;
  const inputId = useMemo(() => nanoid(), []);
  const { options, name, register, error, label } = props;

  return (
    <div className={styles.container}>
      <label className={styles.label}>{label}</label>
      <div className={styles.options_container}>
        {_.map(options, ({ value, label }, index) => {
          const id = inputId + index;
          return (
            <div key={id} className={styles.option}>
              <input
                className={styles.radio}
                type="radio"
                id={id}
                name={name}
                value={value}
                {...register}
              />
              <label className={styles.radio_label} htmlFor={id}>
                {label}
              </label>
            </div>
          );
        })}
      </div>
      {error && <div className={styles.error_message}>{error.message}</div>}
    </div>
  );
};

export const HyamPrismicRadioGroup = withConfigure<
  HyamPrismicRadioGroupProps,
  HyamPrismicRadioGroupStyles
>({
  componentName: "HyamPrismicRadioGroup",
  Component: _HyamPrismicRadioGroup,
  moduleStyles,
});
