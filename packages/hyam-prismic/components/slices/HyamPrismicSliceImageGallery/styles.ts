import cn from "classnames";

export const styles = {
  container:
    "hyam-slice-container pb-16 lg:pb-24",
  gallery: cn(
    "px-2 xl:px-0",
    "hyam-layout-full-width flex gap-2 overflow-auto scrollbar-hide",
    "xl:hyam-cols xl:relative  xl:ml-0 xl:w-full xl:-translate-x-1/2",
  ),
  image_container: cn(
    "relative aspect-hyam-34 shrink-0  overflow-hidden xl:col-span-4 xl:ml-0",
    "w-2/3 max-w-sm lg:w-full lg:max-w-full lg:shrink ",
  ),
  image: "w-full object-cover",
};

export type HyamPrismicSliceImageGalleryStyles =
  typeof styles;
