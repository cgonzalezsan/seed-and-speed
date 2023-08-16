export const styles = {
  container:
    "hyam-slice-container pb-[4rem] xl:pb-[3rem]",
  container_ref: "bg-sky-50 ",
  grid_container_desktop:
    "hyam-cols hidden xl:grid relative h-full",
  content_container_desktop:
    "inline-flex gap-y-20 flex-col group col-span-1 mb-6 md:col-span-3 md:mb-20 xl:col-span-4 h-fit",
  content_container:
    "group col-span-1 mb-6 md:col-span-3 md:mb-20 xl:col-span-4",
  grid_container_mobile: "hyam-cols xl:hidden",
  image_container:
    "relative mb-4 aspect-hyam-34",
  image: "h-full w-full",
  name: "hyam-text-h5 mb-1",
  role: "hyam-text-body font-light",
  button:
    "absolute top-2 right-2 block w-fit cursor-pointer rounded-full border-[1px] border-hyam-black bg-hyam-primary-600 fill-current stroke-none p-2 transition group-hover:bg-hyam-black group-hover:fill-hyam-primary-600 md:top-4 md:right-4",
};

export type HyamPrismicSliceTeamMemberOverviewStyles =
  typeof styles;
