import cn from "classnames";
export const styles = {
  container: "hyam-slice-container",
  content_container:
    "lg:hyam-cols lg:items-center mb-6 md:mb-20",
  image_container: cn(
    "hyam-layout-full-width mb-4 lg:mb-0",
    "lg:col-span-2 xl:col-span-4",
    "lg:col-start-1 xl:col-start-2",
    "md:left-auto  md:w-full md:translate-x-[50vw]",
  ),
};

export type HyamPrismicSlicePortfolioCompanyFeaturedStyles =
  typeof styles;
