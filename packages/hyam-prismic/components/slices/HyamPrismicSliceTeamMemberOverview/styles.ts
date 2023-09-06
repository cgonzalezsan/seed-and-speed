export const styles = {
  container:
    "hyam-slice-container pb-10 md:pb-4",

  image_container:
    "relative mb-4 aspect-hyam-34 group overflow-hidden",
  image: "h-full w-full object-cover",
  name: "hyam-text-h5 mb-1",
  role: "hyam-text-body font-light",
  button:
    "absolute top-2 right-2 block w-fit cursor-pointer rounded-full border-[1px] border-hyam-black bg-hyam-primary-600 fill-current stroke-none p-2 transition group-hover:bg-hyam-black group-hover:fill-hyam-primary-600 md:top-4 md:right-4",
};

export type HyamPrismicSliceTeamMemberOverviewStyles =
  typeof styles;
