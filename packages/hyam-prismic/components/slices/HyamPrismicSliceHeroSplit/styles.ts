import cn from "classnames";
export const styles = {
  container: "hyam-slice-container hyam-cols",

  headline: "mb-4",
  subheadline: "mb-6",
  button: cn(
    //
    "mb-10 xl:mb-0",
    "self-start",
  ),

  // layout = "Left" -> info is on left
  info_left:
    "col-span-6 col-start-1 xl:col-span-5 xl:col-start-1",
  // layout = "Right" -> info is on right
  info_right:
    "col-span-6 col-start-1 xl:col-span-5 xl:col-start-8",

  // layout = "Left" -> image is on right
  image_left: cn(
    "col-span-6",
    "col-start-1",
    "xl:col-span-6",
    "xl:col-start-7",
    "object-cover",
    "aspect-hyam-169",
  ),
  // layout = "Right" -> image is on left
  image_right: cn(
    "col-span-6",
    "col-start-1",
    "xl:col-span-6",
    "xl:col-start-1",
    "object-cover",
    "aspect-hyam-169",
    "xl:order-first",
  ),
};

export type HyamPrismicSliceHeroSplitStyles =
  typeof styles;
