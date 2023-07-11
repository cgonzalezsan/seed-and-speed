import cn from "classnames";

const content_flex =
  "flex flex-col justify-end col-span-2 md:col-span-8";

export const styles = {
  container: cn(
    "hyam-slice-container hyam-cols",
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
    "xl:col-start-4 text-center items-center",
  ),

  headline: "hyam-text-h1 text-black mb-4",
  headline_longWord: "",
  subheadline:
    "hyam-text-h5 text-black mb-8 md:mb-6",
};

export type HyamPrismicSliceHeroSimpleStyles =
  typeof styles;
