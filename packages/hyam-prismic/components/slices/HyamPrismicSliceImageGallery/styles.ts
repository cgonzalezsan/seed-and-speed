import cn from "classnames";

export const styles = {
  container:
    "hyam-slice-container overflow-auto hyam-layout-full-width xl:ml-0 xl:-translate-x-1/2 xl:w-full",
  gallery: cn("flex w-full ", "xl:hyam-cols"),
  image_container:
    "max-w-sm ml-2 w-2/3 shrink-0 xl:col-span-4 aspect-hyam-169 xl:w-full xl:ml-0 relative xl:max-w-full",
  image: "",
};

export type HyamPrismicSliceImageGalleryStyles =
  typeof styles;
