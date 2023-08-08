import cn from "classnames";

export const styles = {
  container: "hyam-slice-container",
  container_fulll_screen:
    "h-screen relative hyam-layout-full-width",
  close_button: cn(
    "absolute top-14 right-2 cursor-pointer rounded-full border-[1px]  border-hyam-black bg-hyam-primary-600 p-1",
    "md:top-14 lg:top-16 ",
    "md:right-4 lg:right-36 xl:right-[9.2%]",
  ),
};

export type HyamPrismicSliceIFrameStyles =
  typeof styles;
