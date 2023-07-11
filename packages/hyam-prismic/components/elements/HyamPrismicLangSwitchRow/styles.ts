import cn from "classnames";

export const styles = {
  container: "flex",

  button_label: cn(
    "text-hyam-primary-600",
    "hyam-text-body-medium",
    "mr-6",
    "cursor-pointer",
    "select-none",
  ),
  button_label_dark: "text-hyam-white",

  button_label_selected: "underline",

  globe_icon: "mr-4 stroke-hyam-black",
  globe_icon_dark: "stroke-hyam-white",
};

export type HyamPrismicLangSwitchRowStyles =
  typeof styles;
