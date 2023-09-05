import cn from "classnames";

export const styles = {
  container: cn(
    "xl:hyam-cols xl:pt-hyam-navbar-h-xl",
  ),
  image_container: cn(
    "aspect-hyam-34 -translate-y-1 overflow-hidden",
    "xl:mt-10",
    "mb-10 xl:mb-24",
    "xl:col-span-5 xl:w-full",
    "hyam-layout-full-width xl:left-0 xl:ml-0 xl:-translate-x-0",
    "navbar-target",
  ),
  text_container:
    "xl:col-span-5 xl:col-start-7 xl:pt-10",
  headline: "hyam-text-h1 mb-10 xl:mb-4",
  subheadline: "hyam-text-h5 mb-12 xl:mb-19",
  quote_container: "mb-16",
  quote:
    " font-light text-[1.375rem] leading-[2.25rem] italic border-l-hyam-primary-600 border-l-8 !-translate-x-2 md:!translate-x-0 pl-5",
  content_container:
    "xl:col-span-6 xl:col-start-2 mb-6 xl:mb-32",
  description_container: "mb-16  xl:mb-12",
  description: "hyam-text-h5 font-light",
  tag_headline:
    "hyam-text-body mb-4 font-bold uppercase",
  company_name:
    "xl:hyam-w-cols-5 flex flex-wrap gap-2",
  information_container:
    "xl:col-span-2 xl:col-start-10 mb-16",
  social_container:
    "mb-6 flex flex-wrap gap-2 ",
  social_link:
    "h-fit w-fit rounded-full border-[1px] border-hyam-black bg-hyam-primary-600 fill-current p-2 transition hover:bg-hyam-black hover:text-hyam-primary-600",
  focuses_container: "mb-6",
  passions_container: "",
  passions:
    "hyam-text-body mb-1 text-hyam-gray-700",
  navigation: "col-span-full",
  navigation_image: "!aspect-hyam-34",
  icon: "h-4 w-4",
};

export type HyamPrismicDocumentTeamMemberStyles =
  typeof styles;
