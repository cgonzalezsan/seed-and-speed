import _ from "lodash";
import cn from "classnames";
import { yTopFull } from "hyam-core/animation/defaults";

export const styles = {
  container: cn(
    "flex",
    "w-full",
    "px-2 xl:px-6",
    "fixed top-0 z-30",
    "items-center",
    "justify-between",
    "drop-shadow-none xl:drop-shadow-xl",
    "bg-hyam-beige",
    "transition-colors duration-1000",
  ),
  container_color_primary: cn(
    "bg-hyam-primary-600 xl:bg-hyam-primary-600",
  ),
  container_scroll_top:
    "bg-transparent xl:bg-hyam-beige",

  logo_container: cn(
    "h-hyam-navbar-h-sm xl:h-hyam-navbar-h-xl",
    "mr-auto flex flex-1",
    "items-center",
  ),
  logo: cn("h-[29px] w-[152px]"),

  links_container: cn(
    "flex-none",
    "hidden xl:flex",
    "gap-8",
  ),

  buttons_container: cn(
    "ml-auto",
    "hidden flex-1",
    "flex-row-reverse items-center justify-start",
    "gap-9 md:gap-4 xl:flex xl:gap-6",
  ),

  hamburger_md: cn(
    "hidden md:block xl:hidden",
    "cursor-pointer",
  ),
  hamburger_sm: cn(
    "block md:hidden",
    "absolute right-2",
    "cursor-pointer",
  ),

  link: cn(
    "hyam-text-caption",
    "hover:text-hyam-primary-800",
    "hover:underline",
    "font-medium uppercase text-hyam-black",
  ),

  link_active: "underline",

  button: "ml-2 xl:ml-0",
};

export type HyamPrismicDocumentNavBarStyle =
  typeof styles;

export const constants = {
  logoHeight: 24,
  hideDesktopNavBarThreshold: 50,
  scrollTopThreshold: -100,
};

//
export const animationProps = {
  pageTransition: {
    container: {},
  },
  firstLoad: {
    container: _.merge(_.cloneDeep(yTopFull), {
      variants: {
        show: {
          transition: { delay: 1 },
        },
      },
    }),
  },
  onScroll: {
    container: yTopFull,
  },
};

export type HyamPrismicDocumentNavBarAnimationProps =
  typeof animationProps;
