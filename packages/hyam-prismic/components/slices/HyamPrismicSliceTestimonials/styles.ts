import cn from "classnames";

const pagination_arrow = cn(
  "cursor-pointer",
  "md-less:mb-2",

  // md:mt-[*px] = (content_container min-h) / 2 - (arrow height) / 2
  "mt-0 md:mt-[112px]",
);

export const styles = {
  container: cn(
    "hyam-slice-container hyam-cols",
  ),

  pagination_arrow_left: cn(
    "order-1",
    pagination_arrow,
    "xl:col-start-2",
  ),
  content_container: cn(
    "order-3 md:order-2",
    "col-start-1 md:col-start-2 xl:col-start-3",
    "col-span-2 md:col-span-4 xl:col-span-8",
    "min-h-[256px]",
  ),
  pagination_arrow_right: cn(
    "order-2 md:order-3",
    pagination_arrow,
    "justify-self-end",
  ),

  quote: "text-center mb-8 lg:col-start-3 lg:col-span-8 md:col-start-1 md:col-span-6 col-start-1 col-span-2",
  avatar: "rounded-full mr-3",

  item_container: cn(
    "flex",
    "flex-col md:flex-row",
    "justify-center",
    "items-center",
  ),
  item_name: cn(
    "hyam-text-body-medium",
    "md:mr-3",
    "md-less:mb-1",
  ),
  item_role: cn("hyam-text-caption", "md:ml-3"),
  item_separator: "hidden md:block",
};

export const constants = {
  avatar_width: 24,
};

export type HyamPrismicSliceTestimonialsStyles =
  typeof styles;
