import cn from "classnames";

// REVIEW_MARCOS Could you please check that Prettier is configured and working on your editor? It should read the config file from ./.prettierrc.json.
export const styles = {
  // REVIEW_MARCOS Please use cn() to organize the class names. We should use automatic-class-sorting-with-prettier as you suggested. But we still need a way to format the class names in a block, and not in a single long line. Maybe we can do a combination of the prettier plugin and cn()?. In any case, for now please use cn() to break down long style strings into blocks.
  container: cn(
    "md:hyam-layout-full-height hyam-layout-full-width hyam-slice-container relative  h-[75vh]  overflow-hidden bg-hyam-primary-600",
  ),
};

export type ClientPrismicSliceAnimatedVideoHeroStyles =
  typeof styles;
