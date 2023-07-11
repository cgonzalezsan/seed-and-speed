import cn from "classnames";

const image = cn(
  "hidden",
  "xl:block",
  "xl:col-start-8",
  "place-self-start",
  "xl:col-span-5",
  "col-start-1",
  "col-span-6",
  "object-cover",
);

export const styles = {
  container:
    "hyam-slice-container hyam-cols items-center",
  left_container: cn(
    "hyam-cols",
    "col-start-1",
    "col-span-2",
    "md:col-start-1",
    "md:col-span-6",
    "xl:col-start-1",
    "xl:col-span-5",
    "xl:grid-cols-5",
  ),

  image_169: cn(image, "aspect-hyam-169"),
  image_34: cn(image, "aspect-hyam-34"),

  headlines_container: cn(
    "col-start-1",
    "col-span-2",
    "md:col-start-1",
    "md:col-span-6",
    "xl:col-start-1",
    "xl:col-span-5",

    "hyam-cols",
    "text-center",
    "xl:block",
    "xl:text-left",

    "mb-10",
  ),

  eyebrow_headline: "col-span-2 md:col-span-6",
  headline_container: "md-only:col-span-6",
  headline: cn(
    "hyam-text-h1",
    "mb-4",
    // "md-only:hyam-w-cols-6",
    "md-only:col-span-6",
    "md-only:mx-auto",
  ),

  subheadline: cn(
    "col-start-1",
    "col-span-2",
    "md:col-start-2",
    "md:col-span-4",
  ),

  form_container: cn(
    "relative",
    "col-start-1",
    "col-span-2",
    "md:col-start-2",
    "md:col-span-4",
    "xl:col-start-1",
    "xl:col-span-5",
  ),

  input_container: "mb-6",

  legal_disclaimer_container: cn("mb-6 mt-10"),
  legal_disclaimer: "mb-4 block",
  server_error_message: cn(
    "mb-6",
    "text-hyam-alert-red",
  ),

  // success overlay ________________________________________________
  success_overlay: cn(
    "absolute",
    "top-0",
    "left-0",
    "h-full w-full",
    "bg-hyam-secondary",
    "pt-16",
    "pl-8",
  ),
  success_headline: cn("hyam-text-h3"),
  success_subheadline: cn(
    "hyam-text-h5",
    "mt-6",
  ),

  // items __________________________________________________________
  items_container: cn(
    //
    "hyam-cols",
    "col-span-2",
    "md:col-span-6",
    "xl:col-span-12",
    "gap-y-10",
    "mt-10",
  ),
  item_container: cn(
    //
    "col-span-2",
    "md:col-span-4",
    "md:col-start-2",
    "xl:col-start-auto",

    "flex",
    "flex-col",
    "items-center",
  ),
  item_title: "mt-4 mb-1",
  item_description:
    "hyam-text-body-normal text-hyam-gray-500",
  icon: "w-9 m-3",
};

export const constants = {
  icon_width: 36,
};

export type HyamPrismicSliceContactStyles =
  typeof styles;
