import cn from "classnames";

export const styles = {
  // Common
  headline_container_center: "",

  item_icon:
    "flex items-center justify-center w-12 h-12 mb-4",
  item_headline: "hyam-text-h4 mb-2",
  item_description: "hyam-text-body-light",

  // Split
  container_split:
    "hyam-slice-container hyam-cols items-start",
  left_container_split: cn(
    "col-start-1",
    "col-span-2 md:col-span-6 xl:col-span-5",
    "mb-10 xl:mb-0",
  ),
  right_container_split: cn(
    "hyam-grid",
    "xl:grid-cols-6",
    "gap-y-8",
    "xl:col-start-7",
    "col-span-2 md:col-span-6 xl:col-span-6",
  ),
  item_container_split:
    "col-span-1 md:col-span-3",
  button_container_split: "",
  subheadline_split: "mb-6 md:mb-6",

  // Center
  container_center:
    "hyam-slice-container hyam-cols items-start",
  left_container_center:
    "col-start-1 xl:col-span-12 md:col-span-6 col-span-2 mb-10",
  right_container_center: cn(
    "hyam-grid",
    "xl:grid-cols-8",
    "gap-y-8",
    "xl:col-start-3",
    "col-span-2 md:col-span-6 xl:col-span-8",
  ),
  item_container_center:
    "col-span-1 md:col-span-3 xl:col-span-4",
  button_container_center:
    "flex justify-center",
  subheadline_center: "mb-6 md:mb-6",
};

export const constants = {
  icon_width: 36,
};

export type HyamPrismicSliceFeaturesStyles =
  typeof styles;
