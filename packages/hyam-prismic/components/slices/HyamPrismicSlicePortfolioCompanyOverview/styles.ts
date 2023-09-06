import cn from "classnames";

export const styles = {
  container:
    "hyam-slice-container hyam-cols gap-6 pb-16 md:pb-24",
  company_container: cn(
    "flex flex-col rounded-xl bg-hyam-white p-6",
    "col-span-2 sm:col-span-1 md:col-span-3 xl:col-span-4",
  ),
  button_container: "mt-auto w-fit",
  image_container: "h-16 lg:h-20 mb-6",
  info_container: "mb-6",
  subheadline: "text-hyam-grey mb-4",
  badges: "mr-2 mt-2",
  image: "h-full w-1/2 object-contain",
};

export type HyamPrismicSlicePortfolioCompanyOverviewStyles =
  typeof styles;
