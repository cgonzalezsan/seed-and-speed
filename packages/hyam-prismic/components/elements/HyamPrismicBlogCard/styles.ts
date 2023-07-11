import cn from "classnames";

export const styles = {
  container_columns: cn(
    "col-span-2 md:col-span-4",
    "col-start-1 md:col-start-2 xl:col-start-auto",
  ),
  container_fullWidth: cn(
    //
    "hyam-slice-container",
    "col-span-2 md:col-span-6 xl:col-span-12",
    "hyam-cols items-center",
    "gap-y-6",
  ),

  badge: "mb-3",
  eyeybrow_headline: "mb-2",
  headline_columns: "mb-4",
  headline_fullWidth: "mb-4",
  headline_longWord: "",
  lead: "mb-6",

  image_columns: cn(
    "aspect-hyam-169 object-cover",
    "mb-6",
    "w-full",
  ),
  image_fullWidth: cn(
    "w-full",
    "aspect-hyam-169 object-cover mb-6 order-2",
    "col-span-2 md:col-span-6",
    "col-start-1 xl:col-start-7",
  ),

  data_container_columns: "",
  data_container_fullWidth: cn(
    //
    "flex flex-col order-1 items-start",
    "col-span-2 md:col-span-6",
    "col-start-1",
  ),
};

export type HyamPrismicBlogCardStyles =
  typeof styles;
