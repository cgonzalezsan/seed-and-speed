import cn from "classnames";

export const styles = {
  container:
    "hyam-slice-container hyam-cols gap-6",
  company_container: cn(
    "rounded-xl bg-hyam-white p-6",
    "col-span-2 sm:col-span-1 md:col-span-3 xl:col-span-4",
  ),
  image_container: "h-6 lg:h-8 mb-6",
  info_container: "mb-6",
  subheadline: "text-hyam-grey mb-4",
  image: "h-full",
};

export type HyamPrismicSlicePortfolioCompanyOverviewStyles =
  typeof styles;
