import cn from "classnames";

export const styles = {
  container: "hyam-layout hyam-slice-container flex flex-col",
  logo: "xl:mb-14 mb-12 self-center",

  description_container: "hyam-cols",
  description: cn(
    //
    "text-hyam-gray-500",
    "xl:col-start-4 xl:col-span-6",
    "md:col-start-2 md:col-span-4",
  ),

  links_grid: cn(
    //
    "hyam-cols",
  ),
  links_container: cn(
    //
    "col-start-1 col-span-2",
    "md:col-start-2 md:col-span-4",
    "xl:col-start-1 xl:col-span-12",

    "hyam-cols",
    "md:flex md:flex-wrap",
    "md:justify-center",

    "xl:my-10 my-12",
    "gap-8",
    "md:gap-6",
  ),
  link: cn(
    //
    "cursor-pointer",
    "block",
    "text-hyam-primary-600",
    "hover:text-hyam-primary-800",
  ),
  copyright_information: "text-hyam-gray-500 self-start md:self-center",
};
