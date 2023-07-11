import cn from "classnames";

// styling taken form:
// https://flowbite.com/docs/forms/toggle/
export const styles = {
  container: cn("flex items-center"),
  toggle_container: cn(
    "relative",
    "inline-flex items-center",
    "cursor-pointer",
  ),
  label: cn(
    "hyam-text-caption text-hyam-gray-900",
    "ml-2",
  ),
  checkbox: "sr-only peer",

  toggle: cn(
    "peer",
    "w-10 h-5",
    "rounded-full",
    "bg-gray-500",

    "peer-checked:bg-hyam-gray-900",
    "peer-checked:after:translate-x-5",

    "after:content-['']",
    "after:absolute",
    "after:top-[2px] after:left-[2px]",
    "after:h-4 after:w-4",
    "after:bg-white after:rounded-full",
    "after:transition-all",
  ),

  error_message: "text-hyam-alert-red",
};

export type HyamPrismicToggleStyles =
  typeof styles;
