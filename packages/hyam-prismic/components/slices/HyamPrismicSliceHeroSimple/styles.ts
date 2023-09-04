import cn from "classnames";

const content_flex =
  "flex flex-col justify-end col-span-2 md:col-span-8";

export const styles = {
  container: cn(
    "hyam-slice-container hyam-cols",
  ),
  container_full: cn(
    "hyam-slice-container hyam-layout-full-width hyam-layout-full-height ml-0 -translate-x-1/2",
  ),
  container_full_colored: cn(
    "hyam-slice-container hyam-layout-full-width hyam-layout-full-height  ml-0 -translate-x-1/2",
    "navbar-target",
  ),

  content_flex_left: cn(
    content_flex,
    "items-start",
  ),
  content_flex_right: cn(
    content_flex,
    "items-start xl:col-start-7",
  ),
  content_flex_center: cn(
    content_flex,
    "items-center text-center xl:col-start-3",
  ),
  content_full: cn(
    content_flex,
    "mx-auto flex max-w-5xl items-center px-8 text-center",
  ),

  content_full_colored: cn(
    content_flex,
    " mx-auto flex max-w-5xl items-center px-8 text-center",
  ),

  headline: "hyam-text-h1 text-black mb-4",
  headline_longWord: "",
  subheadline:
    "hyam-text-h5 text-black mb-8 md:mb-6",
  subheadline_full:
    "hyam-text-h5 text-black mb-8 md:mb-6",
  headline_full: "hyam-text-h1 text-black mb-4",
  subheadline_full_colored:
    "hyam-text-h5 text-black mb-8 md:mb-6",
  headline_full_colored:
    "hyam-text-h1 text-black mb-4",
};

export type HyamPrismicSliceHeroSimpleStyles =
  typeof styles;
