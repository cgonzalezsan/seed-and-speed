import cn from "classnames";

export const styles = {
  container: "hyam-cols",
  item_container: cn(
    "col-span-1 md:col-span-3 xl:col-span-6",
    "mb-6 md:mb-20",
  ),
};

export type HyamGridZigZag2ColsStyles =
  typeof styles;

export const constants = {
  secondColOffset: "110px",
};
