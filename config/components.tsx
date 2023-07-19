import cn from "classnames";
import { ComponentsConfig } from "hyam-prismic/types/componentsConfig";
import Hamburger from "src/svg/hamburger-36px.svg";

export const componentsConfig: ComponentsConfig =
  {
    HyamPrismicSliceTestimonials: {},

    HyamLayout: {
      styles: {
        container: "bg-hyam-beige",
      },
    },

    HyamPrismicButton: {
      textColorContained: "black",
      rightIcon: <div>X</div>,
    },

    HyamPrismicDocumentNavBar_Drawer: {
      styles: {
        top_container:
          "justify-end border-none",
        top_items_container: cn(
          "border-none",
          "pb-0",
          "gap-y-10",
          "items-center",
        ),
        middle_items_container: cn(
          "py-10",
          "border-none",
          "items-center",
        ),
        bottom_items_container: "items-center",
        link: "text-hyam-black",
        logo_container: "hidden",
      },
    },

    HyamPrismicDocumentNavBar: {
      stylesReplace: {
        container: cn(
          "w-full",
          "px-6",
          "fixed top-0 z-20",
          "flex",
          "items-center",
          "justify-between",
          "drop-shadow-none xl:drop-shadow-md",
          "bg-hyam-beige",
        ),
        container_home_page:
          "!bg-hyam-primary-600",
      },
      styles: {
        link: "text-hyam-black uppercase font-medium",
        // TODO there's an issue with mergeStyles or twMerge. Classname
        // "hidden" is removed for the following line:
        // buttons_container: "grow-0",
        buttons_container:
          "grow-0 hidden md:flex",

        logo: cn("h-[28.5px] w-[151px]"),
      },
      langSwitchUi: "row",
      Hamburger: Hamburger,
    },

    HyamPrismicLangSwitchRow: {
      styles: {
        button_label: cn(
          "hyam-text-body-normal text-hyam-black",
          "text-center leading-[28px]",
        ),
        button_label_selected: cn(
          "no-underline",
          "rounded-full",
          "border border-hyam-black",
          "h-[30px] w-[30px]",
        ),
      },
      stylesReplace: {
        globe_icon: "hidden",
      },
    },

    HyamPrismicHeadlines: {
      styles: {
        headline_center: "bg-teal-500",
      },
    },

    HyamPrismicSliceHeroBackgroundMedia: {
      stylesReplace: {
        content_grid_fullscreen:
          "hyam-cols hyam-layout z-10 bottom-0 static lg:absolute order-2 justify-start height-auto",
      },
      styles: {
        container_fullscreen: cn(
          "!h-auto bg-hyam-black lg:!h-screen",
        ),

        image: cn(
          "h-auto  w-full object-contain lg:h-full lg:object-cover",
          "order-1",
        ),

        headline: "hyam-text-h2 m-0",
        subheadline: "font-light m-0",

        content_flex_center: cn(
          "flex-start mt-6 mb-6 md:mb-8 lg:mb-8 xl:col-span-8 xl:col-start-3",
          "justify-start",
          "grow-0",
          "gap-6",
        ),
        fullscreen_image_overlay:
          "bg-gradient-to-t from-hyam-black bottom-0 top-auto h-1/2",
      },
      imageProps: { fill: false },
    },

    HyamPrismicSliceLogoSlider: {
      styles: {
        logo_link_sliding:
          "bg-transparent mr-0 md:mr-0 hover:bg-transparent",
      },
      logoSeparator: (
        <div className="hyam-text-h5 mx-8 self-center text-hyam-primary-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <rect
              x="11"
              width="2"
              height="24"
              fill="#C6FE20"
            />
            <rect
              x="24"
              y="10.2031"
              width="2"
              height="24"
              transform="rotate(90 24 10.2031)"
              fill="#C6FE20"
            />
          </svg>
        </div>
      ),
    },
  };
