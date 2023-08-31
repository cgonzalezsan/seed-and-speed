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
    "justify-center gap-6",
    "xl-less:hidden",
  ),
  next_text_container_xl: cn(
    "flex flex-col",
    "justify-center gap-6",
    "text-right",
    "xl-less:hidden",
  ),

  prevnext_label_xl: cn(
    "hyam-text-h5 font-medium",
    "hidden: xl:block",
    "transition-all duration-300",
    "underline underline-offset-8",
    "decoration-transparent group-hover:decoration-hyam-primary-600",
  ),

  prev_label_lg: cn(
    "hyam-text-h5 font-medium",
    "block xl:hidden",
    "md-less:ml-2",
    "transition-all duration-300",
    "underline underline-offset-8",
    "decoration-transparent group-hover:decoration-hyam-primary-600",
  ),
  next_label_lg: cn(
    "hyam-text-h5 font-medium",
    "block xl:hidden",
    "md-less:mr-2",
    "text-right",
    "transition-all duration-300",
    "underline underline-offset-8",
    "decoration-transparent group-hover:decoration-hyam-primary-600",
  ),

  prevnext_company_name: "hyam-text-body",
  role: "hyam-text-caption font-light block",

  prev_company_name_lg: cn(
    "hyam-text-body block",
    "md-less:ml-2",
    "xl:hidden",
  ),
  next_company_name_lg: cn(
    "hyam-text-body block",
    "text-right",
    "md-less:mr-2",
    "xl:hidden",
  ),

  role_lg: cn(
    "hyam-text-caption mt-1 block font-light xl:hidden",
    "md-less:mx-2",
  ),

  prev_image_container: cn(
    "flex w-44 flex-col md:w-auto",
    "gap-5 xl:gap-0",
  ),
  next_image_container: cn(
    "flex w-44 flex-col md:w-auto",
    "items-end",
    "text-right",
    "gap-5 xl:gap-0",
  ),

  image: cn(
    "aspect-square",
    "object-cover",
    "!w-24 md:!w-32",
  ),
};

export type HyamPrismicPageNavRowStyles =
  typeof styles;

export const constants = {
  navImageHeight: 220,
};
