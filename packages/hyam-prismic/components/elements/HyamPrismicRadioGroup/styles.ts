import cn from "classnames";

export const styles = {
  container: "",
  error_message: cn(
    "text-hyam-alert-red",
    "mt-6",
  ),

  label: cn(
    "hyam-text-h5",
    "text-hyam-gray-900",
  ),

  options_container: cn("flex", "mt-6"),
  option: cn("flex", "items-center"),
  radio: cn("mr-2", "w-5 h-5"),
  radio_label: cn("mr-10", "hyam-text-caption"),
};

export type HyamPrismicRadioGroupStyles =
  typeof styles;
