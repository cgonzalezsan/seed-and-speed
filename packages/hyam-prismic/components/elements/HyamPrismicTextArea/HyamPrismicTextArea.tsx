import { classNamesWithMerge as cn } from "hyam-core/utils/tailwindMerge";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { mergeStyles } from "hyam-core/utils";
import { styles as moduleStyles, HyamPrismicTextAreaStyles, constants } from "./styles";

export type HyamPrismicTextAreaProps = {
  styles?: Partial<HyamPrismicTextAreaStyles>;
  label?: string | null;
  placeholder?: string | null;
  error?: FieldError;
  register?: UseFormRegisterReturn;
};

export const HyamPrismicTextArea = (props: HyamPrismicTextAreaProps) => {
  const { styles: propsStyles = {}, label, register, error, placeholder } = props;
  const styles = mergeStyles(moduleStyles, propsStyles);

  return (
    <div className={styles.container}>
      <label className={styles.label}>{label}</label>
      <textarea
        placeholder={placeholder || ""}
        className={cn(styles.text_area, { [styles.text_area_error]: !!error })}
        rows={constants.text_area_rows}
        {...register}
      ></textarea>
      {error && <div className={styles.error_message}>{error.message}</div>}
    </div>
  );
};
