import cn from "classnames";

export const styles = {
  container: "flex flex-col",
  label:
    "hyam-text-caption mb-2 text-hyam-gray-900",

  text_area: cn(
    "appearance-none",
    "border",
    "bg-hyam-gray-50",
    "border-hyam-gray-300",
    "rounded",
    "focus:outline-none",
    "py-3.5",
    "px-4",
    "placeholder-hyam-gray-500",
    "bg-hyam-gray-100",
    "rounded-lg",
  ),
  text_area_error: cn(
    "placeholder-hyam-alert-red",
    "bg-red-50",
    "border-hyam-alert-red",
  ),
  error_message: cn(
    "text-hyam-alert-red",
    "mt-2",
  ),
};

export const constants = {
  text_area_rows: 8,
};

export type HyamPrismicTextAreaStyles =
  typeof styles;
