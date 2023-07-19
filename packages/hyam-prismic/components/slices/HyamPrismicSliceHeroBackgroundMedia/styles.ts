import cn from "classnames";

const content_flex =
  "flex flex-col justify-end col-span-2 md:col-span-6 mb-8 md:mb-24";

export const styles = {
  container_fullscreen: cn(
    "hyam-layout-full-width",
    "hyam-layout-container",
    "relative",
    "hyam-layout-full-height",
  ),
  container_cropped: cn(
    "hyam-layout-container",
    "relative",
  ),

  content_grid_fullscreen: cn(
    "hyam-cols",
    "hyam-layout",
    "hyam-layout-full-height",
    "z-10",
    "absolute",
    "bottom-0",
  ),
  content_grid_cropped: cn(
    "hyam-cols",
    "hyam-layout",
    "px-4",
    "md:px-9",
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

  content_flex_cropped: "mt-8 md:mt-24",

  image: "object-cover",
  headline: "hyam-text-h1 text-white mb-4",
  subheadline: "hyam-text-h5 text-white mb-8 md:mb-6",
  fullscreen_image_container: "w-full hyam-169 relative overflow-hidden",
  fullscreen_image_overlay: "w-full h-full absolute top-0"

};

export type HyamPrismicSliceHeroBackgroundMediaStyles =
  typeof styles;

export const animationProps = {};

export type HyamPrismicSliceHeroBackgroundMediaAnimationProps =
  typeof animationProps;
