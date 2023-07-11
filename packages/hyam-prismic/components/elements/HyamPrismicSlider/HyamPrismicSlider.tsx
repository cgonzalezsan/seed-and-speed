import _ from "lodash";
import { useMemo } from "react";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { styles as moduleStyles, HyamPrismicSliderStyles } from "./styles";
import { nanoid } from "nanoid";
import { tailwindFullConfig } from "hyam-core/utils/getTailwindTheme";

export type HyamPrismicSliderProps = {
  styles?: Partial<HyamPrismicSliderStyles>;
  stylesReplace?: Partial<HyamPrismicSliderStyles>;
  label: string;
  error?: FieldError;
  register?: UseFormRegisterReturn;
  watch?: () => string;
  options: string[];
};

/** Taken from here https://codepen.io/duplich/pen/qjYQEZ
 *  NOTE: Slider progress is not supported in Chrome
 */
const getSliderProgressWorkaround = (index: number, indexMax: number) => {
  const percentage = `${Math.round((index / indexMax) * 100)}%`;

  const colorHyamGray = tailwindFullConfig.theme?.colors?.["hyam-gray"] as Record<
    string,
    string
  >;

  const leftColor = colorHyamGray?.["900"] || "red";
  const rightColor = colorHyamGray?.["200"] || "yellow";

  return {
    style: {
      background: `linear-gradient(to right,
        ${leftColor} 0%, ${leftColor} ${percentage},
        ${rightColor} ${percentage}, ${rightColor} 100%
      )`,
    },
  };
};

const _HyamPrismicSlider = (props: HyamPrismicSliderProps) => {
  const styles = props.styles as HyamPrismicSliderStyles;
  const inputId = useMemo(() => nanoid(), []);
  const { label, error, register, options, watch = () => 0 } = props;

  const inputMax = options.length - 1;
  const _selectedOptionIndex = watch();
  const selectedOptionIndex = Number(_selectedOptionIndex) || 0;
  const selectedOptionLabel = options[selectedOptionIndex];

  return (
    <div className={styles.container}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
      </label>
      <div className={styles.slider_container}>
        <input
          {...getSliderProgressWorkaround(selectedOptionIndex, inputMax)}
          className={styles.input}
          id={inputId}
          type="range"
          min={0}
          max={inputMax}
          {...register}
        />
        <div className={styles.selected_option}>{selectedOptionLabel}</div>
      </div>
      {error && <div className={styles.error_message}>{error.message}</div>}
    </div>
  );
};

export const HyamPrismicSlider = withConfigure<
  HyamPrismicSliderProps,
  HyamPrismicSliderStyles
>({
  componentName: "HyamPrismicSlider",
  Component: _HyamPrismicSlider,
  moduleStyles,
});
