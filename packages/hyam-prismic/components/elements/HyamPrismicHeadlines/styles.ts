import cn from "classnames";

export const styles = {
  // Common
  subheadline: "mb-12 md:mb-10",
  headline_container: "",
  eyebrow_headline: "mb-3 hyam-text-h6",

  // Center
  headlines_container_center: cn("hyam-cols", "text-center"),
  eyebrow_headline_center: "lg:col-start-3 lg:col-span-8 md:col-start-1 md:col-span-6 col-start-1 col-span-2",
  headline_container_center: "lg:col-start-3 lg:col-span-8 md:col-start-1 md:col-span-6 col-start-1 col-span-2",
  headline_center: cn(
    "mb-4",
    // center aligned 5 columns on md-only
    "md-only:hyam-w-cols-5",
    "md-only:mx-auto",
  ),
  subheadline_center: cn(
    "col-start-1 md:col-start-2 xl:col-start-4",
    "col-span-2 md:col-span-4 xl:col-span-6",
  ),

  // Left
  headlines_container_left: cn(
    "hyam-cols",
    "grid-cols-2 md:grid-cols-6 xl:grid-cols-5",
  ),
  eyebrow_headline_left: "col-span-5",
  headline_container_left: "col-span-2 md:col-span-5",
  headline_left: "mb-4",
  subheadline_left: cn(
    "col-start-1",
    "col-span-2 md:col-span-4 xl:col-span-5",
  ),
};

export type HyamPrismicHeadlinesStyles = typeof styles;
