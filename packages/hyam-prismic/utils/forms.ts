import { z } from "zod";
import { useIntl } from "react-intl";
import { $PropertyType } from "utility-types";

import { FormElementSlice } from ".slicemachine/prismicio";

type FormElementVariation = $PropertyType<FormElementSlice, "variation">;

export const useFormSchemas = () => {
  const { formatMessage } = useIntl();
  const errorGenericRequired = formatMessage({ id: "form_error_required_generic" });

  const schemas: Record<FormElementVariation, z.ZodString | z.ZodBoolean> = {
    email: z
      .string()
      .min(1, { message: formatMessage({ id: "form_error_required_email" }) })
      .email({
        message: formatMessage({ id: "form_error_invalid_email" }),
      }),
    toggle: z.boolean(),
    textInput: z.string().min(1, { message: errorGenericRequired }),
    textArea: z.string().min(1, { message: errorGenericRequired }),
    radioButtons: z.string({
      required_error: errorGenericRequired,
      invalid_type_error: errorGenericRequired,
    }),
    numericSlider: z.string().min(1, { message: errorGenericRequired }),
  };

  return schemas;
};
