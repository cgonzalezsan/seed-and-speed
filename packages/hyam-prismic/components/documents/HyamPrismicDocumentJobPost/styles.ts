import cn from "classnames";

export const styles = {
  container: "hyam-cols",
  slice_zone_container: cn(
    //
    "col-start-1 xl:col-start-4",
    "col-span-2 md:col-span-6 xl:col-span-6",
  ),
};

export type HyamPrismicDocumentJobPostStyles = typeof styles;
