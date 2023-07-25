import cn from "classnames";

const logo_container = cn(
  "bg-hyam-gray-100",
  "hover:bg-hyam-gray-300",
  "aspect-hyam-169",
  "flex",
  "justify-center",
  "items-center",
);

// TODO refactor styles and use only flex + hyam-w-cols-* classes instead of hyam-grid
export const styles = {
  container: "hyam-slice-container",
  logo_image: "max-h-16 px-4 object-contain",

  // Full Grid
  logos_container_full_grid:
    "hyam-grid place-content-center",

  logos_container_full_grid_few_items: cn(
    "hyam-grid place-content-center",
    "xl:flex xl:flex-wrap xl:hyam-col-gap",
    "xl:justify-center",
  ),

  logo_container_full_grid: cn(
    logo_container,
    "md:col-span-2",
  ),

  logo_container_full_grid_few_items:
    "xl:hyam-w-cols-2",

  // Sliding
  logos_container_sliding:
    "hyam-layout-full-width overflow-x-auto scrollbar-hide flex",

  logo_link_sliding: cn(
    logo_container,
    "flex-none",
    "hyam-w-cols-1",
    "md:hyam-w-cols-2",
    "mr-2",
    "md:mr-6",
  ),
  button_container: "flex justify-center mb-10",
  logo_container_sliding: cn("flex")
};

export type HyamPrismicSliceLogoSliderStyles =
  typeof styles;
