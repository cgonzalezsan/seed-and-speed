import cn from "classnames";

export const styles = {
  container: "hyam-cols grid",
  item_container: cn(
    "col-span-1 md:col-span-2 xl:col-span-4",
    "mb-6 md:mb-20",
  ),
};

export type HyamGridZigZag3ColsStyles =
  typeof styles;

export const constants = {
  middleColOffset: "200px",
};
