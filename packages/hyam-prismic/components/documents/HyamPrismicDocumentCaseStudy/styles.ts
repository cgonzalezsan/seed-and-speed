import cn from "classnames";

export const styles = {
  container:
    "pt-hyam-navbar-h-sm xl:pt-hyam-navbar-h-xl",
  slice_zone_container: "",

  slice_rich_text_container: "hyam-cols",
  slice_rich_text_content_container: cn(
    "col-span-2 md:col-span-6",
    "col-start-1 xl:col-start-4",
  ),
};

export type HyamPrismicDocumentCaseStudyStyles =
  typeof styles;
