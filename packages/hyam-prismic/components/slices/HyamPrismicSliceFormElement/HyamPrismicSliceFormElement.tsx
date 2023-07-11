import _ from "lodash";
import { $PropertyType } from "utility-types";
import { FormElementSlice } from ".slicemachine/prismicio";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { styles as moduleStyles, HyamPrismicSliceFormElementStyles } from "./styles";
import { HyamPrismicInput, HyamPrismicTextArea } from "hyam-prismic/components";

type FormElementVariation = $PropertyType<FormElementSlice, "variation">;

export type HyamPrismicSliceFormElementProps = {
  slice: FormElementSlice;
  error?: FieldError;
  register?: UseFormRegisterReturn;
  styles?: Partial<HyamPrismicSliceFormElementStyles>;
  stylesReplace?: Partial<HyamPrismicSliceFormElementStyles>;
};

const _HyamPrismicSliceFormElement = (props: HyamPrismicSliceFormElementProps) => {
  const { slice, register, error } = props;
  const { primary } = slice;

  const inputVariations: FormElementVariation[] = ["textInput", "email"];

  if (_.includes(inputVariations, slice.variation)) {
    return (
      <HyamPrismicInput register={register} error={error} label={primary.element_label} />
    );
  }

  if (slice.variation === "textArea") {
    return (
      <HyamPrismicTextArea
        register={register}
        error={error}
        label={primary.element_label}
      />
    );
  }

  return <div>HyamPrismicSliceFormElement: Invalid variation</div>;
};

export const HyamPrismicSliceFormElement = withConfigure<
  HyamPrismicSliceFormElementProps,
  HyamPrismicSliceFormElementStyles
>({
  componentName: "HyamPrismicSliceFormElement",
  Component: _HyamPrismicSliceFormElement,
  moduleStyles,
});
