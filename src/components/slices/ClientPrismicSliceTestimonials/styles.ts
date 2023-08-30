export const styles = {
  // min-h-[560px] md:min-h-[580px] lg:min-h-[700px] xl:min-h-[630px] 2xl:min-h-[670px]
  container: "hyam-slice-container relative",
  content:
    " px-4 xl:hyam-cols xl:px-0 xl:items-center",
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

  hiddenTestimonial:
    "absolute px-4 xl:hyam-cols xl:px-0 xl:items-center invisible",
};

export type ClientPrismicSliceTestimonialsStyles =
  typeof styles;
