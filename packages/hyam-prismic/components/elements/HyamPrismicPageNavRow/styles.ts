import cn from "classnames";

export const styles = {
  // NAV -------------------------------------------------
  container: cn(
    "flex w-full justify-between",
    "md-less:hyam-layout-full-width",
    "mb-16 xl:mb-24",
  ),
  prevnext: cn("flex", "gap-6", "group"),

  prev_text_container_xl: cn(
    "flex flex-col",
    "justify-between",
    "xl-less:hidden",
  ),
  next_text_container_xl: cn(
    "flex flex-col",
    "justify-between",
    "text-right",
    "xl-less:hidden",
  ),

  prevnext_label_xl: cn(
    "hyam-text-h3",
    "hidden: xl:block",
    "transition-all duration-300",
    "underline underline-offset-8",
    "decoration-transparent group-hover:decoration-hyam-primary-600",
  ),

  prev_label_lg: cn(
    "hyam-text-h3",
    "block xl:hidden",
    "md-less:ml-2",
    "transition-all duration-300",
    "underline underline-offset-8",
    "decoration-transparent group-hover:decoration-hyam-primary-600",
  ),
  next_label_lg: cn(
    "hyam-text-h3",
    "block xl:hidden",
    "md-less:mr-2",
    "text-right",
    "transition-all duration-300",
    "underline underline-offset-8",
    "decoration-transparent group-hover:decoration-hyam-primary-600",
  ),

  prevnext_company_name: "hyam-text-h5",

  prev_company_name_lg: cn(
    "hyam-text-h5 font-medium",
    "md-less:ml-2",
    "xl:hidden",
  ),
  next_company_name_lg: cn(
    "hyam-text-h5 font-medium",
    "text-right",
    "md-less:mr-2",
    "xl:hidden",
  ),

  prev_image_container: cn(
    "flex flex-col",
    "gap-5",
  ),
  next_image_container: cn(
    "flex flex-col",
    "items-end",
    "text-right",
    "gap-5",
  ),

  image: cn(
    "aspect-square",
    "object-cover",
    "md:hyam-w-cols-2 w-[33vw]",
  ),
};

export type HyamPrismicPageNavRowStyles =
  typeof styles;

export const constants = {
  navImageHeight: 220,
};
