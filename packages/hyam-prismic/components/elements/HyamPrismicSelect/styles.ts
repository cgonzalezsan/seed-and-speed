import cn from "classnames";

export const styles = {
  container: "flex flex-col",
  label: "hyam-text-caption mb-2",

  select: cn(
    "appearance-none",
    "border",
    "rounded-lg",
    "focus:outline-none",
    "py-3.5",
    "px-4",
    "bg-hyam-gray-100",
    "border-hyam-gray-300",
    "placeholder-hyam-gray-500",
    "w-full",
  ),

  select_container: cn("relative"),

  select_arrow: cn(
    "absolute",
    "top-[18px] right-4",
    "h-4 w-4",
    "pointer-events-none",
  ),

  error_message: "text-hyam-alert-red",
};

export type HyamPrismicSelectStyles =
  typeof styles;
