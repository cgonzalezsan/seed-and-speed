import cn from "classnames";
export const styles = {
  container:
    "hyam-slice-container overflow-visible",
  content_container:
    "lg:hyam-cols lg:items-center mb-6 md:mb-20",
  image_container: cn(
    "hyam-layout-full-width mb-6 lg:mb-0",
    "lg:col-span-2 xl:col-span-4",
    "lg:col-start-1 xl:col-start-2",
    "md:left-auto  md:w-full md:translate-x-[50vw]",
  ),
  text_container:
    "lg:col-span-3 lg:col-start-4 xl:col-span-5 xl:col-start-7",
  headline: "hyam-text-h3 mb-4",
  subheadline: "mb-2 lg:mb-4",
  button_container: "mt-4 lg:mt-6",

  container_carousel:
    "hyam-slice-container md:pb-28 lg:pb-28",
  text_container_carousel: "hyam-w-cols-6",
};

export type HyamPrismicSlicePortfolioCompanyFeaturedStyles =
  typeof styles;
