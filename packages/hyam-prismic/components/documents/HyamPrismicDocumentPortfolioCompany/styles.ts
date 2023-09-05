import cn from "classnames";

export const styles = {
  container:
    "pt-hyam-navbar-h-sm xl:pt-hyam-navbar-h-xl",

  // BODY ------------------------------------------------
  body_container: cn(
    "hyam-cols",
    "gap-y-16 xl:gap-y-6",
    "mb-16 xl:mb-32",
  ),
  body_title: cn("hyam-text-h3", "mb-6"),
  body_description_container: cn(
    "col-start-1 xl:col-start-2",
    "col-span-2 md:col-span-6 xl:col-span-6",
  ),
  body_description_paragraph:
    "hyam-text-h5 font-light",
  body_metadata_container: cn(
    "flex",
    "flex-col",
    "gap-6",
    "col-start-1 xl:col-start-10",
    "col-span-2 md:col-span-6 xl:col-span-3",
  ),
  body_metadata_item: "",
  body_metadata_item_paragraph:
    "hyam-text-caption font-light",
  body_metadata_item_title: cn(
    "hyam-text-body",
    "uppercase",
    "font-medium",
    "mb-4",
  ),

  body_metadata_badges: "flex gap-2",

  // HERO ------------------------------------------------
  hero_container: cn(
    "hyam-grid",
    "gap-y-6",
    "xl:pt-10",
    "mb-6 xl:mb-24",
  ),
  hero_image: cn(
    "w-full overflow-hidden",
    "aspect-square",
    "object-cover",
  ),
  hero_image_container: cn(
    "xl-less:-mt-hyam-navbar-h-sm",
    "xl-less:hyam-layout-full-width",
    "col-span-2 md:col-span-6 xl:col-span-5",
    "aspect-square overflow-hidden",
    "navbar-target",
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
  hero_content_founders_label: cn(
    "hyam-text-body font-medium uppercase",
    "mb-4",
  ),
  hero_content_founders_paragraph:
    "hyam-text-caption font-light",
};

export type HyamPrismicDocumentPortfolioCompanyStyles =
  typeof styles;
