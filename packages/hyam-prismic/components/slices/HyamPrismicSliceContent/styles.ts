import cn from "classnames";
export const styles = {
  container: "hyam-slice-container hyam-cols",

  subheadline: "mb-6 md:mb-6",
  button: "mb-10 xl:mb-0",

  // layout = "Left" -> info is on left
  info_left: "col-span-6 col-start-1 xl:col-span-5 xl:col-start-1",
  // layout = "Right" -> info is on right
  info_right: "col-span-6 col-start-1 xl:col-span-5 xl:col-start-8",

  // layout = "Left" -> image is on right
  image_left: cn(
    "col-span-6",
    "col-start-1",
    "xl:col-span-6",
    "xl:col-start-7",
    "object-cover",
    "aspect-hyam-169"
  ),
  // layout = "Right" -> image is on left
  image_right: cn(
    "col-span-6",
    "col-start-1",
    "xl:col-span-6",
    "xl:col-start-1",
    "object-cover",
    "aspect-hyam-169",
    "xl:order-first"
  ),

  // cropped_image_background variation
  container_cropped: "hyam-slice-container",
  image_cropped: "py-10 flex flex-col items-center px-6",
  button_cropped: "",
  all_headlines_cropped: "text-hyam-white",
};

export type HyamPrismicSliceContentStyles = typeof styles;
