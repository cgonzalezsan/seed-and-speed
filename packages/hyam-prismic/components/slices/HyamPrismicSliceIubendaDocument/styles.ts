import cn from "classnames";

export const styles = {
  container: "hyam-slice-container hyam-cols",
  html_container: cn(
    "col-span-2 md:col-span-6 xl:col-span-8",
  ),
  html_heading1: cn(
    "hyam-text-h1",
    "mb-16 xl:mb-32",
  ),
  html_oList: "mb-10",
  html_list: "mb-10",
};

export type HyamPrismicSliceIubendaDocumentStyles =
  typeof styles;
