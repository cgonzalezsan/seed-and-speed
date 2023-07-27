import cn from "classnames";

const content_flex =
  "flex flex-col justify-end col-span-2 md:col-span-8";

export const styles = {
  container: cn(
    "hyam-slice-container hyam-cols",
  ),
  container_full: cn(
    "hyam-slice-container",
  ),

  content_flex_left: cn(
    content_flex,
    "items-start",
  ),
  content_flex_right: cn(
    content_flex,
    "xl:col-start-7 items-start",
  ),
  content_flex_center: cn(
    content_flex,
    "xl:col-start-3 text-center items-center",
  ),
  content_full: cn(
    content_flex,
    "hyam-layout-full-width flex text-center max-w-5xl items-center -translate-x-1/2 ml-0 px-8",
  ),

  headline: "hyam-text-h1 text-black mb-4",
  headline_longWord: "",
  subheadline:
    "hyam-text-h5 text-black mb-8 md:mb-6",
  subheadline_full:
    "hyam-text-h5 text-black mb-8 md:mb-6",
  headline_full: "hyam-text-h1 text-black mb-4",
};

export type HyamPrismicSliceHeroSimpleStyles =
  typeof styles;
