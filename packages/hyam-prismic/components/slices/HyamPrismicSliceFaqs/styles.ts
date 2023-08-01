import cn from "classnames";

export const styles = {
  container: "hyam-slice-container",
  split_container:
    "hyam-slice-container hyam-grid",

  image_container:
    "hyam-slice-container hyam-cols items-start pt-6",

  left_container:
    "col-start-1 xl:col-span-5 md:col-span-6 col-span-2 mb-6 xl:mb-0 align-left",

  left_image_container:
    "col-span-2 md:col-span-6 xl:col-start-1 xl:col-end-7 align-left xl:px-8 pt-0 hidden md:block",

  headlines_container: "hyam-w-cols-8",

  subheadline: "mb-6 md:mb-6",

  right_container: cn(
    "xl:grid-cols-6",
    "xl:col-start-7",
    "col-span-6",
  ),

  right_container_center: cn(
    "xl:grid-cols-8",
    "xl:col-start-3",
    "col-span-6",
    "xl:col-span-8",
  ),

  item_container: cn(
    "col-span-2",
    "md:col-span-6",
  ),

  item_heading: cn(
    "flex",
    "w-full",
    "justify-between",
    "items-center",
    "border-top",
    "border-b-grey border-b",
    "cursor-pointer",
  ),
  item_question: cn("hyam-text-h6", "py-6"),

  item_answer: cn(
    "hyam-text-caption",
    "hidden",
  ),

  item_answer_open: cn(
    "hyam-text-caption",
    "visible",
    "pb-8",
    "mt-6",
    "border-b-grey border-b",
  ),

  icon: "shrink-0",

  icon_open: "-scale-y-100",
};

export type HyamPrismicSliceFaqsStyles =
  typeof styles;
