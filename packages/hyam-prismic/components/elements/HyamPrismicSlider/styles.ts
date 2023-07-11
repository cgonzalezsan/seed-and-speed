import cn from "classnames";

export const styles = {
  container: "",
  label: cn(
    "hyam-text-h5",
    "text-hyam-gray-900",
    "mb-6",
  ),

  slider_container: cn(
    "flex",
    "justify-between",
    "items-center",
    "mt-6",
  ),

  input: cn(
    "appearance-none",
    "w-[160px] md:w-[280px] xl:w-[240px]",
    "h-2",
    "rounded-lg",
    "cursor-pointer",

    "slider-thumb:appearance-none",
    "slider-thumb:bg-white",
    "slider-thumb:border-solid",
    "slider-thumb:border",
    "slider-thumb:border-hyam-gray-200",
    "slider-thumb:w-6 slider-thumb:h-6",
    "slider-thumb:rounded-full",
    "slider-thumb:drop-shadow-sm",
  ),
  selected_option: cn(
    "hyam-text-h3",
    "text-hyam-black",
    "text-right",
  ),

  error_message: "text-hyam-alert-red",
};

export type HyamPrismicSliderStyles =
  typeof styles;
