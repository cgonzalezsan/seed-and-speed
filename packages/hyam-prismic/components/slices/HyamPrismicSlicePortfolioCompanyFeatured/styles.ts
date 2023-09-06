import cn from "classnames";
export const styles = {
  container:
    "hyam-slice-container overflow-visible",
  content_container:
    "lg:hyam-cols lg:items-center mb-16 md:mb-20",
  image_container: cn(
    "overflow-hidden",
    "ml-[50%] mb-6 w-screen -translate-x-[50vw] lg:mb-0",
    "lg:col-span-2 xl:col-span-4",
    "lg:col-start-1 xl:col-start-2",
    "md:ml-0  md:w-full md:translate-x-0",
  ),
  featured_image:
    "w-full h-full object-cover !relative",
  text_container:
    "lg:col-span-3 lg:col-start-4 xl:col-span-5 xl:col-start-7",
  headline: "hyam-text-h3 mb-4",
  subheadline: "mb-2 lg:mb-4",
  button_container: "mt-4 lg:mt-6",

  //Carousel Variant------------------------------------------------

  carousel_container_slice:
    "hyam-slice-container md:pb-28 lg:pb-28",
  carousel_text_container: "hyam-w-cols-7",

  carousel_heading:
    "mb-6 text-center md:text-left",
  carousel_subheading:
    "mb-6 text-center md:text-left hyam-w-cols-6",
  carousel_cta_desktop:
    "hidden md:block mx-auto w-fit md:mx-0",
  carousel_cta_mobile:
    "block md:hidden mx-auto w-fit md:mx-0 mt-8",
  carousel_container: " z-50 mt-8",

  carousel_left_button: cn(
    "button-carousel absolute -bottom-19 z-50 hidden rounded-full border-[1px] border-hyam-black bg-hyam-primary-600 p-2 transition md:block",
    " hover:bg-hyam-black hover:text-hyam-primary-600",
  ),
  carousel_right_button: cn(
    "button-carousel absolute -bottom-19 z-50 hidden -translate-x-full rounded-full border-[1px] border-hyam-black bg-hyam-primary-600 p-2 transition md:block",
    " hover:bg-hyam-black hover:text-hyam-primary-600",
  ),
  carousel_company_container:
    "relative aspect-hyam-34 w-auto ",
  carousel_top_gradient:
    "absolute top-0 z-10 h-1/3 w-full bg-gradient-to-b from-hyam-black/40 ",
  carousel_bottom_gradient:
    "absolute bottom-0 z-10 h-1/5 w-full bg-gradient-to-t from-hyam-black ",
  carousel_overlay:
    "hidden absolute top-0 z-10 h-full w-full bg-black/20 ",
  carousel_image_container:
    "h-full w-full overflow-hidden",
  carousel_image: "h-full w-full object-cover",
  carousel_badges_container:
    "absolute left-6 top-4 z-20 ",
  carousel_badges:
    "mr-2 mt-2 border-hyam-white",
  carousel_badges_text: "text-hyam-white",
  carousel_company_button:
    "absolute bottom-6 left-6 z-20",
};

export type HyamPrismicSlicePortfolioCompanyFeaturedStyles =
  typeof styles;
