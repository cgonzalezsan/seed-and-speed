import cn from "classnames";

// TODO same styles should be applied to HyamHtml and HyamPrismicRichText
//      class names should come from here:
//      https://prismic.io/docs/technical-reference/prismicio-react

export const styles = {
  container: "",
  paragraph: cn(
    "hyam-text-body-normal",
    "mb-10",
  ),
  heading1: cn("hyam-text-h1", "mb-6"),
  heading2: cn("hyam-text-h2", "mb-6"),
  heading3: cn("hyam-text-h3", "mb-6"),
  heading4: cn("hyam-text-h4", "mb-6"),
  heading5: cn("hyam-text-h5", "mb-6"),
  heading6: cn("hyam-text-h6", "mb-6"),
  hyperlink: cn(
    "text-hyam-primary-600",
    "underline",
  ),
  image: cn("w-full"),

  // ul
  list: cn("list-disc", "list-inside", "mb-10"),
  // ol
  oList: cn(
    "list-decimal",
    "list-inside",
    "mb-10",
  ),
  // li
  listItem: "",
  // li
  oListItem: "",

  horizontalRule: "mb-10",
};

export type HyamHtmlStyles = typeof styles;
