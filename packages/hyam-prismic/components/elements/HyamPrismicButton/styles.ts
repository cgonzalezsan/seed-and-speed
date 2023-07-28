import cn from "classnames";

export const styles = {
  container: "inline-block cursor-pointer",

  container_contained: cn(
    "px-12",
    "py-3",
    "rounded-lg",
    "flex items-center gap-2",
    "bg-hyam-primary-600",
    "hover:bg-hyam-primary-800",
  ),
  container_outline: cn(
    "px-12",
    "py-3",
    "rounded-lg",
    "border",
    "border-hyam-primary-600",
    "hover:border-hyam-primary-800",
    "bg-hyam-white",
    "text-hyam-primary-600",
    "hover:text-hyam-primary-800",
  ),
  container_text: cn(
    "items-center",
    "justify-center",
    "bg-hyam-white",
    "text-hyam-primary-600",
    "hover:text-hyam-primary-800",
  ),
  chevron_icon: "ml-2 inline-block",
  right_icon_container: "",
  prismic_link_wrapper: "",
  container_contained_secondary: cn(
    "px-12",
    "py-3",
    "rounded-lg",
    "flex items-center gap-2",
    "bg-hyam-primary-600",
    "hover:bg-hyam-primary-800",
  ),
};

export type HyamPrismicButtonStyles =
  typeof styles;
