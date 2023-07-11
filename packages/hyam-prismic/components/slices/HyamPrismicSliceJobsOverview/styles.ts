import cn from "classnames";

export const styles = {
  container: cn("hyam-slice-container hyam-cols", "gap-y-10"),

  primary_container: cn(
    "col-start-1",
    "col-span-2 md:col-span-6 xl:col-span-5",
  ),

  items_container: cn(
    "hyam-cols",
    "gap-y-8",
    "grid-cols-2 md:grid-cols-6 xl:grid-cols-6",
    "col-start-1 xl:col-start-7",
    "col-span-2 md:col-span-6",
  ),
};

export type HyamPrismicSliceJobsOverviewStyles = typeof styles;
