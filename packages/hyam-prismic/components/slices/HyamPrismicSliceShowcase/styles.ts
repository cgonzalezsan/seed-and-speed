import cn from "classnames";
import { animationVariants as av } from "hyam-core/animation/defaults";

export const styles = {
  container: "hyam-slice-container hyam-cols",

  left_container:
    "col-span-2 md:col-span-6 xl:col-start-1 xl:col-end-7 align-left",

  right_container: cn(
    "xl:col-start-8 xl:col-end-12 xl:col-span-4",
    "hidden xl:block",
    "",
  ),

  headlines_container: "hyam-cols",

  headlines: "col-span-8",

  items_container: "select-none",

  item_container: cn(
    "col-span-2",
    "md:col-span-6",
  ),

  item_headline: cn(
    "flex",
    "justify-between",
    "w-full",
    "cursor-pointer",
    "py-6",
  ),

  icon_and_headline: cn("flex", "hyam-text-h6"),

  item_description_container: cn(
    "overflow-y-auto scrollbar-hide",
    "border-b border-b-gray-700",
  ),
  item_description: cn(
    "hyam-text-caption",
    "pb-8",
  ),

  item_description_with_icons: "ml-8",

  fold_icon: cn("block", "translate-y-1.5"),

  item_icon: "mr-4",
};

export const constants = {
  icon_width: 24,
};

export type HyamPrismicSliceShowcaseStyles =
  typeof styles;

const variants = {
  item_container: {
    close: {},
    open: {},
  },
  item_description_container: {
    close: av.accordion_close,
    open: av.accordion_open,
  },
};

export const animationProps = {
  item_container: {
    whileHover: "open",
    initial: "close",
    animate: "close",
    variants: variants.item_container,
  },
  item_description_container: {
    variants:
      variants.item_description_container,
  },
};

export type HyamPrismicDocumentNavBarAnimationProps =
  typeof animationProps;
