import cn from "classnames";

export const styles = {
  container: "hyam-slice-container",
  blog_cards_container:
    "hyam-cols mb-10 gap-y-10 md:gap-y-12",
  button_container: "flex justify-center",
  blog_card_container: cn(
    "col-span-2 md:col-span-4",
    "col-start-1 md:col-start-2 xl:col-start-auto",
  ),
  blog_card_container_columns: "",
  blog_card_image_columns: "",

  pagination_container: cn(
    "flex",
    "justify-between xl:justify-center",
    "items-center",
    "gap-6",
  ),
  pagination_arrow: "cursor-pointer",
};

export type HyamPrismicSliceBlogPostOverviewStyles =
  typeof styles;
