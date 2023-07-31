import cn from "classnames";

export const styles = {
  container: "hyam-slice-container",
  gallery: cn(
    " hyam-layout-full-width flex w-full overflow-auto",
    " xl:hyam-cols xl:relative  xl:ml-0 xl:-translate-x-1/2",
  ),
  image_container:
    "max-w-sm ml-2 w-2/3 shrink-0 xl:col-span-4 aspect-hyam-169 xl:w-full xl:ml-0 relativ",
  image: "",
};

export type HyamPrismicSliceImageGalleryStyles =
  typeof styles;
