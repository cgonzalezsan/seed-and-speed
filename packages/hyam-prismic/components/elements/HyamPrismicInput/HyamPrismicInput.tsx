import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { mergeStyles } from "hyam-core/utils";
import { styles as moduleStyles, HyamPrismicInputStyles } from "./styles";
import { classNamesWithMerge as cn } from "hyam-core/utils/tailwindMerge";

export type HyamPrismicInputProps = {
  styles?: Partial<HyamPrismicInputStyles>;
  label?: string | null;
  placeholder?: string | null;
  error?: FieldError;
  register?: UseFormRegisterReturn;
};

export const HyamPrismicInput = (props: HyamPrismicInputProps) => {
  const { styles: propsStyles = {}, label, register, error, placeholder } = props;
  const styles = mergeStyles(moduleStyles, propsStyles);

  return (
    <div className={styles.container}>
      <label className={styles.label}>{label}</label>
      <input
        className={cn(styles.input, { [styles.input_error]: !!error })}
        type="text"
        placeholder={placeholder || ""}
        {...register}
      />
      {error && <div className={styles.error_message}>{error.message}</div>}
    </div>
  );
};
