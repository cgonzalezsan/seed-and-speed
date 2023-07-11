import cn from "classnames";

export const styles = {
  // Common
  badge: "mb-3",
  eyeybrow_headline: "mb-2",
  headline: "mb-4",
  button: "",

  // Rows layout
  container_rows: cn(
    //
    "col-span-2 md:col-span-5",
    "border-b border-hyam-gray-200 pb-8",
    "last:border-0 last:pb-0",
  ),
  lead_rows:
    "mb-6 md:mb-4 hyam-text-body-normal text-hyam-gray-500",

  // FullWidthCenter layout
  container_fullWidthCenter: cn(
    "hyam-slice-container",
    "pb-0 md:pb-0 xl:pb-0",
    "flex flex-col items-start",
    "col-span-2 md:col-span-5",
    "col-start-1 xl:col-start-4",
  ),
  lead_fullWidthCenter: "mb-6",
};

export type HyamPrismicJobCardStyles = typeof styles;
