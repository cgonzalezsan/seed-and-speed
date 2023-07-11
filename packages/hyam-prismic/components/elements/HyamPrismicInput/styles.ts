import cn from "classnames";

// TODO Find a way to re-use these styles among Input, TextArea, Select,
// etc.
export const styles = {
  container: "flex flex-col",
  label:
    "hyam-text-caption mb-2 text-hyam-gray-900",

  input: cn(
    "appearance-none",
    "border",
    "rounded-lg",
    "focus:outline-none",
    "py-3.5",
    "px-4",
    "bg-hyam-gray-100",
    "border-hyam-gray-300",
    "placeholder-hyam-gray-500",
  ),

  input_error: cn(
    "placeholder-hyam-alert-red",
    "bg-red-50",
    "border-hyam-alert-red",
  ),

  error_message: cn(
    "text-hyam-alert-red",
    "mt-2",
  ),
};

export type HyamPrismicInputStyles =
  typeof styles;
