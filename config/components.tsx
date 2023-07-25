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
      styles: {
        container_contained: cn(
          "group px-4 py-[6px] uppercase",
          "hyam-text-caption  font-medium",
          "rounded-full border border-hyam-black",
          "hover:border-hyam-white hover:bg-hyam-black hover:text-hyam-primary-600",
        ),
      },
      textColorContained: "black",
      rightIcon: (
        <div>
          <svg
            className="h-2 w-2 stroke-hyam-black group-hover:stroke-hyam-primary-600"
            xmlns="http://www.w3.org/2000/svg"
            width="8"
            height="8"
            viewBox="0 0 8 8"
          >
            <g clip-path="url(#clip0_3986_19795)">
              <path
                d="M4.02602 0.373977V3.22602H3.97398V0.373977H4.02602ZM3.97398 3.97398H4.02602V4.02602H3.97398V3.97398ZM4.77398 4.02602V3.97398H7.62602V4.02602H4.77398ZM3.97398 4.77398H4.02602V7.62602H3.97398V4.77398ZM3.22602 3.97398V4.02602H0.373977L0.373977 3.97398H3.22602Z"
                stroke-width="0.747954"
              />
            </g>
            <defs>
              <clipPath id="clip0_3986_19795">
                <rect
                  width="8"
                  height="8"
                  fill="white"
                />
              </clipPath>
            </defs>
          </svg>
        </div>
      ),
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
        headline_center: "mb-6",
        subheadline: "md-4 md:md-6",
      },
    },

    HyamPrismicSliceHeroBackgroundMedia: {
      stylesReplace: {
        content_grid_fullscreen: cn(
          "hyam-cols hyam-layout height-auto bottom-0 z-10",
          "static lg:absolute",
          "order-2 justify-start",
        ),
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
          "flex-start mt-6 mb-6 md:mb-8 lg:mb-8",
          "justify-start",
          "grow-0",
          "gap-6",
          "xl:col-span-8 xl:col-start-3",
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
    HyamPrismicSliceSocialProof: {
      styles: {
        item_icon: "hidden",
        item_container: cn(
          "mt-2  rounded-2xl ",
          "py-4 px-6  md:mt-6  md:py-8 xl:px-8 xl:py-14",
          "sm:col-span-1 md:col-span-3 lg:col-span-3 xl:col-span-4 ",
        ),
        item_headline: "hyam-text-h5 mb-1",
        item_subheadline: "hyam-text-h4 mb-6",
      },
    },
    HyamPrismicSliceContent: {
      styles: {
        container: "",
        info_right: "xl:col-start-7",
        subheadline: "md:col-span-5",
        image_right:
          " xl:col-start-2 col-span-4 xl:col-span-4 aspect-hyam-43",
      },
    },
    HyamPrismicSliceHorizontalDivider: {
      styles: {
        divider:
          "hidden md:block border-[1px] border-hyam-light-grey",
      },
    },
  };
