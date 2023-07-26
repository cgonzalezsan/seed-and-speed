export const styles = {
  //The content inside is with position abosulute so I have to specify the height
  container:
    "hyam-slice-container relative h-[36rem] md:h-[38rem] lg:h-[44rem] xl:h-[38rem] 2xl:h-[42rem] ",
  content:
    " px-4 xl:hyam-cols xl:px-0 xl:items-center absolute",
  text_container:
    "xl:col-span-5 xl:col-start-2",
  quote:
    "text-[1.375rem] italic leading-9 font-light mb-6 lg:text-[1.75rem] lg:leading-10",
  info_container: "flex gap-2 mb-12",
  name: "hyam-text-caption font-medium",
  role: "hyam-text-caption font-light",
  image_container:
    "relative aspect-hyam-169 w-1/3 xl:col-start-8 xl:col-span-4 xl:w-full",
  avatar: "",
};

export type ClientPrismicSliceTestimonialsStyles =
  typeof styles;
