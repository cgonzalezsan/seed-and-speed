import _ from "lodash";
import cn from "classnames";
import { yTopFull } from "hyam-core/animation/defaults";

export const styles = {
  container: cn(
    "hyam-layout",
    "fixed top-0 z-20",
    "flex",
    "items-center",
    "bg-hyam-white",
    "transition-colors duration-1000",
  ),
  container_color_primary: cn(
    "bg-hyam-primary-600 xl:bg-hyam-primary-600",
  ),
  container_scroll_top: "",

  logo_container: cn(
    // NOTE: setting the height of the whole nav bar on the logo container
    "h-hyam-navbar-h-sm xl:h-hyam-navbar-h-xl",
    "flex items-center",
    "flex-none",
  ),
  logo: "mr-20 xl:h-6 h-4 w-auto",

  links_container: cn(
    "flex-none",
    "hidden xl:flex",
    "gap-8",
  ),

  buttons_container: cn(
    "hidden xl:flex",
    "flex grow justify-end",
    "gap-8 md:gap-4 xl:gap-6",
    "items-center",
  ),

  hamburger_md: cn(
    "hidden md:block xl:hidden",
    "cursor-pointer",
  ),
  hamburger_sm: cn(
    "block md:hidden",
    "absolute right-4",
    "cursor-pointer",
  ),

  link: cn(
    "hyam-text-caption",
    "font-bold",
    "text-hyam-primary-600",
    "hover:text-hyam-primary-800",
    "hover:underline",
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
