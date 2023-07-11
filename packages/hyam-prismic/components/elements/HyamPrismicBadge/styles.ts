import cn from "classnames";

const container = "inline-block px-2.5 py-0.5 rounded-md";

export const styles = {
  container_primary: cn(container, "bg-hyam-primary-100"),
  label_primary: "block text-hyam-primary-800 hyam-text-xs",

  container_gray: cn(container, "bg-hyam-gray-100"),
  label_gray: "block text-hyam-gray-900 hyam-text-xs",
};

export type HyamPrismicBadgeStyles = typeof styles;
