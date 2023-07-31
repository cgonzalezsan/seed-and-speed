import cn from "classnames";

export const styles = {
  container: cn("hyam-slice-container"),

  headline: "hyam-text-h1 text-black mb-4",
  subheadline:
    "hyam-text-h5 text-black mb-8 md:mb-6 px-4",
  content_grid: cn("hyam-cols"),

  button_container: "mt-8 flex justify-center",
  item_container: cn(
    "col-span-2 md:col-span-3 xl:col-span-3",
    "mt-4",
    "p-4 xl:p-6",
    "bg-gray-100",
  ),

  item_icon:
    "flex items-center justify-center w-12 h-12 mb-4",
  item_headline: "hyam-text-h2 mb-2",
  item_subheadline:
    "hyam-text-h5 text-gray-900 font-medium mb-2",
  item_description: "text-gray-500",

  container_secondary: cn(
    "hyam-slice-container",
  ),

  headline_secondary:
    "hyam-text-h1 text-black mb-4",
  subheadline_secondary:
    "hyam-text-h5 text-black mb-8 md:mb-6 px-4",

  content_grid_secondary: cn("hyam-cols"),

  item_container_secondary: cn(
    "col-span-2 md:col-span-3 xl:col-span-3",
    "mt-4",
    "p-4 xl:p-6",
    "bg-sky-100",
  ),

  item_icon_secondary:
    "flex items-center justify-center w-12 h-12 mb-4",
  item_headline_secondary: "hyam-text-h2 mb-2",
  item_subheadline_secondary:
    "hyam-text-h5 text-gray-900 font-medium mb-2",
  item_description_secondary: "text-gray-500",
};

export const constants = {
  icon_width: 36,
};

export type HyamPrismicSliceSocialProofStyles =
  typeof styles;
