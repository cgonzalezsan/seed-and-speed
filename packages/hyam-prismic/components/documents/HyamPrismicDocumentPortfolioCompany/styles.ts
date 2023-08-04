import cn from "classnames";

export const styles = {
  container:
    "pt-hyam-navbar-h-sm xl:pt-hyam-navbar-h-xl",

  // NAV -------------------------------------------------
  nav_container: cn(
    "flex w-full justify-between",
    "md-less:hyam-layout-full-width",
    "xl:mb-24",
  ),
  nav_prevnext: cn("flex", "gap-6"),
  nav_prev_text_container: cn(
    "flex flex-col",
    "justify-between",
  ),
  nav_next_text_container: cn(
    "flex flex-col",
    "justify-between",
    "text-right",
  ),
  nav_prevnext_label: cn(
    "hyam-text-h3",
    "block",
  ),
  nav_image: cn(
    "aspect-square",
    "object-cover",
    "md:hyam-w-cols-2 w-[33vw]",
  ),

  // BODY ------------------------------------------------
  body_container: cn(
    "hyam-cols",
    "gap-y-6",
    "xl:mb-32",
  ),
  body_description_container: cn(
    "col-start-1 xl:col-start-2",
    "col-span-2 md:col-span-6 xl:col-span-6",
  ),
  body_metadata_container: cn(
    "flex",
    "flex-col",
    "gap-6",
    "col-start-1 xl:col-start-10",
    "col-span-2 md:col-span-6 xl:col-span-3",
  ),
  body_metadata_item: "",
  body_metadata_item_title: cn(
    "hyam-text-body",
    "mb-4",
  ),

  // HERO ------------------------------------------------
  hero_container: cn(
    "hyam-grid",
    "gap-y-6",
    "xl:pt-10",
    "mb-6 xl:mb-24",
  ),
  hero_image: cn(
    "w-full",
    "aspect-square",
    "object-cover",
  ),
  hero_image_container: cn(
    "xl-less:-mt-hyam-navbar-h-sm",
    "xl-less:hyam-layout-full-width",
    "col-span-2 md:col-span-6 xl:col-span-5",
    "aspect-square",
  ),

  hero_content_container: cn(
    "flex",
    "flex-col",
    "gap-6 xl:gap-12",
    "col-start-1 xl:col-start-7",
    "col-span-2 md:col-span-6 xl:col-span-5",
    "xl:justify-center",
  ),
  hero_content_logo:
    "hyam-w-cols-1 md:hyam-w-cols-3 xl:hyam-w-cols-4",
  hero_content_founders: "",
};

export const constants = {
  navImageHeight: 220,
};

export type HyamPrismicDocumentPortfolioCompanyStyles =
  typeof styles;
