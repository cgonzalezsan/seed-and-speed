import cn from "classnames";

export const styles = {
  container: "",
  item_container: "flex flex-col",
  item_link: cn(
    "block",
    "mt-4",
    "text-hyam-primary-600",
    "hover:text-hyam-primary-800",
    // "hyam-text-body",
  ),
};

export type HyamPrismicSliceFooterLinkColumnStyles =
  typeof styles;
