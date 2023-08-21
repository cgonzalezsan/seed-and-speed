import cn from "classnames";
import { ComponentsConfig } from "hyam-prismic/types/componentsConfig";
import Hamburger from "src/svg/hamburger-36px.svg";
import HamburgerClose from "src/svg/hamburger-close-36px.svg";
import ArrowLeftGreen16px from "src/svg/arrow-left-green-16px.svg";

const slice_rich_text_children = cn(
  "col-span-2 md:col-span-6 xl:col-span-6",
  "col-start-1 md:col-start-1 xl:col-start-4",
  "px-0",
);
const slice_rich_text_heading = cn(
  slice_rich_text_children,
  "h-fit",
);

export const componentsConfig: ComponentsConfig =
  {
    HyamPage404: {
      buttonProps: {
        leftIcon: <ArrowLeftGreen16px />,
        variant: "Contained Secondary Button",
      },
    },
    HyamPrismicPortfolioCompanyTags: {
      styles: {
        container: "w-fit inline",
      },
    },
    HyamPrismicBadge: {
      styles: {
        container_primary: cn(
          "py-1.5 px-6",
          "rounded-full",
          "border border-hyam-gray-500",
          "bg-transparent",
        ),
        label_primary: "hyam-text-caption",
      },
    },
    HyamPrismicSliceIFrame: {
      styles: {
        container_fulll_screen:
          "z-40 top-0 -translate-y-2 bg-inherit fixed bg-hyam-beige",
        close_button: "-mt-10",
      },
    },
    HyamPrismicDocumentFooter: {
      socialMediaLinksPosition: "bottom",
      styles: {
        container:
          "bg-hyam-white px-2 border-t-4 border-hyam-primary-600",
        brand_logo: "hidden xl:block",
        brand_description: "hidden xl:block",
        social_icons_container:
          "[&_img]:w-8 m-0 xl:hidden",
        bottom_container:
          "hyam-cols columns-2 xl:mt-16",
        links_container:
          "xl:col-span-7 xl:flex xl:justify-between",
        link_col_container: cn(
          "font-light",
          "col-span-1  md:col-span-2",
          "last:hidden xl:last:block",
          "xl:hyam-w-cols-2",
        ),
        copyright_information:
          "font-light xl:order-first xl:col-span-11",
      },
    },
    HyamPrismicSliceFooterLinkColumn: {
      styles: {
        item_link: cn(
          "w-fit text-hyam-black transition-all duration-200",
          " decoration-transparent hover:decoration-hyam-primary-600",
          "underline underline-offset-4",
        ),
      },
    },
    HyamPrismicSliceFaqs: {
      stylesReplace: {
        item_answer: cn(
          "hyam-text-h5",
          "hidden opacity-0",
        ),
        icon: "",
        icon_open:
          "[&>span>.close]:hidden [&>span>.open]:block",
      },
      styles: {
        container: "pt-0",
        item_heading: "border-none gap-4 ",
        item_question:
          "hyam-text-h5 font-medium",
        item_answer: "visible",
        right_container: cn(
          "min-h-[35rem]",
          "xl:col-start-4",
          "col-span-6",
        ),
        item_container:
          "border-b border-hyam-light-grey",
        item_answer_open:
          "h-auto opacity-100 hyam-text-h5 font-light border-none mt-2",
      },
      icon: (
        <>
          <span className="block w-fit rounded-full border-[1px] border-hyam-black bg-hyam-primary-600 fill-current stroke-none p-2 transition hover:bg-hyam-black hover:fill-hyam-primary-600">
            <svg
              className="close fill-inherit"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="17"
              viewBox="0 0 16 17"
              fill="none"
            >
              <g clip-path="url(#clip0_4384_1874)">
                <path d="M7.2 0.984375H8.8V16.9944H7.2V0.984375Z" />
                <path d="M16 8.18888V9.78988H0L8.74228e-08 8.18888H16Z" />
              </g>
              <defs>
                <clipPath id="clip0_4384_1874">
                  <rect
                    width="16"
                    height="16.01"
                    fill="white"
                    transform="translate(0 0.984375)"
                  />
                </clipPath>
              </defs>
            </svg>
            <svg
              className="open hidden"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="17"
              viewBox="0 0 16 17"
              fill="current"
            >
              <path d="M16 8.1875V9.7885H0L8.74228e-08 8.1875H16Z" />
            </svg>
          </span>
        </>
      ),
    },
    HyamPrismicSliceCallToAction: {
      styles: {
        headline:
          "hyam-text-body font-medium uppercase",
      },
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
        bottom_items_container:
          "items-center p-0",
        link: "text-hyam-black hyam-text-h5 uppercase font-medium",
        logo_container: "hidden",
        close_icon: "p-0 h-9 w-9",
      },
      CloseIcon: HamburgerClose,
    },

    HyamPrismicDocumentNavBar: {
      stylesReplace: {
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
        logo: cn("h-[29px] w-[152px]"),
      },
      styles: {
        logo_container: "flex flex-1 mr-auto",
        buttons_container: cn(
          "hidden xl:flex",
          "flex-1",
          "ml-auto",
          "flex-row-reverse",
          "justify-start",
          "!gap-9",
        ),
        hamburger_sm: "right-2",

        link: "text-hyam-black uppercase font-medium",
        // TODO there's an issue with mergeStyles or twMerge. Classname
        // "hidden" is removed for the following line:
        // buttons_container: "grow-0",
        container_home_page:
          "!bg-hyam-primary-600",
        container_scroll_top:
          "bg-transparent xl:bg-hyam-beige",
        button_home_page: "hidden",
      },
      langSwitchUi: "row",
      Hamburger: Hamburger,
    },

    HyamPrismicSliceTestimonials: {},

    HyamLayout: {
      styles: {
        container: "bg-hyam-beige",
      },
    },

    HyamPrismicButton: {
      styles: {
        container_contained: cn(
          "stroke-hyam-black px-4 py-[6px] uppercase text-hyam-black transition hover:stroke-hyam-primary-600",
          "hyam-text-caption  font-medium",
          "rounded-full border border-hyam-black",
          "hover:border-hyam-white hover:bg-hyam-black hover:text-hyam-primary-600",
        ),
        container_contained_secondary: cn(
          "stroke-hyam-primary-600 text-hyam-primary-600 hover:stroke-hyam-primary-600",
          "px-4 py-[6px] uppercase",
          "hyam-text-caption  font-medium",
          "rounded-full border border-hyam-black",
          "bg-hyam-black transition hover:border-transparent hover:bg-hyam-black/75  hover:text-hyam-primary-600",
        ),
      },
      rightIconExternalLink: (
        <svg
          className="h-4 w-4 rotate-45"
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 32 32"
        >
          <path
            fill="currentColor"
            d="M16 4L6 14l1.41 1.41L15 7.83V28h2V7.83l7.59 7.58L26 14L16 4z"
          />
        </svg>
      ),
      rightIcon: (
        <div>
          <svg
            className="h-2 w-2 "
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

    HyamPrismicLangSwitchRow: {
      styles: {
        container: "items-end",
        button_label: cn(
          "hyam-text-body-normal text-hyam-black",
          "text-center leading-[28px]",
          "h-[30px] w-[30px]",
        ),
        button_label_selected: cn(
          "no-underline",
          "rounded-full",
          "border border-hyam-black",
          "-translate-y-[1px]",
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
          "mb-8 !h-auto bg-hyam-black md:mb-9 lg:mb-10 lg:!h-screen",
        ),

        image: cn(
          "h-auto  w-full object-contain lg:h-full lg:object-cover",
          "order-1",
        ),

        headline: "hyam-text-h2 m-0 text-white",
        subheadline:
          "font-light m-0 text-white",

        content_flex_center: cn(
          "flex-start mt-6 mb-6 md:mb-8 lg:mb-8",
          "justify-start",
          "grow-0",
          "gap-6",
          "xl:col-span-8 xl:col-start-3",
        ),
        fullscreen_image_overlay:
          "bg-gradient-to-t from-hyam-black bottom-0 top-auto h-1/2",
        fullscreen_image_container:
          "[&_img]:!relative",
      },
      imageProps: {
        fill: false,
      },
    },

    HyamPrismicSliceLogoSlider: {
      styles: {
        logo_link_sliding:
          "bg-transparent mr-0 md:mr-0 hover:bg-transparent",
        button_container: "mb-6",
        logo_image: "object-cover w-full",
      },
      logoSeparator: (
        <div className="hyam-text-h5 mx-8 self-center fill-current text-hyam-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
          >
            <rect
              x="11"
              width="2"
              height="24"
            />
            <rect
              x="24"
              y="10.2031"
              width="2"
              height="24"
              transform="rotate(90 24 10.2031)"
            />
          </svg>
        </div>
      ),
      headlinesStyles: {
        subheadline: "mb-4 md:mb-6",
      },
    },
    HyamPrismicSliceSocialProof: {
      styles: {
        item_icon: "hidden",
        item_container: cn(
          "mt-2  rounded-2xl ",
          "py-4 px-6  md:mt-6  md:py-8 xl:px-8 xl:py-14",
          "sm:col-span-1 md:col-span-3 lg:col-span-3 xl:col-span-4 ",
        ),
        item_headline:
          "hyam-text-h5 mb-1 font-medium",
        item_subheadline: "hyam-text-h4 mb-6 ",
        item_description:
          "text-hyam-black font-light",

        item_icon_secondary: "hidden",
        item_container_secondary: cn(
          "bg-hyam-primary-600",
          "mt-2  rounded-2xl ",
          "py-4 px-6  md:mt-6  md:py-8 xl:px-8 xl:py-14",
          "sm:col-span-1 md:col-span-2 lg:col-span-2 xl:col-span-4 ",
        ),
        item_headline_secondary:
          "hyam-text-h5 mb-6 font-medium",
        item_subheadline_secondary:
          "hyam-text-h4 mb-6 hidden",
      },
    },
    HyamPrismicSliceContent: {
      styles: {
        container:
          "md-less:hyam-layout-full-width",
        info_right: cn(
          "lx:max-w-full col-span-full max-w-xl md-less:px-2",
          " mt-8 lg:mt-0",
          "lg:col-start-4 xl:col-start-7",
          "order-2",
        ),
        subheadline: "md:col-span-5",
        image_right: cn(
          "order-1",
          "w-[50rem]",
          "col-span-4 aspect-hyam-43",
          "lg:col-span-2 xl:col-span-4",
          "lg:col-start-1 xl:col-start-2",
        ),
        container_video: "",
        video: "",
        text_video: cn(
          "mx-auto",
          "max-w-4xl xl:max-w-6xl ",
          "py-4 md:py-8",
          " px-10  xl:px-0",
        ),
      },
      headlinesStyles: {
        headlines_container_left:
          "block lg:grid-start-4",
      },
    },
    HyamPrismicSliceHorizontalDivider: {
      styles: {
        container: "hyam-cols",
        divider:
          "hidden lg:block border-hyam-light-grey my-8 md:my-9 lg:my-10 lg:col-start-1 col-span-6 xl:col-start-2 xl:col-span-10 ",
      },
    },
    HyamPrismicSliceHeroSimple: {
      styles: {
        headline:
          "[&>span]:whitespace-nowrap [&>span]:decoration-hyam-primary-600 [&>span]:underline-offset-[10px] md:[&>span]:underline-offset-[15px]",
        content_flex_center: "pt-8 xl:pt-20",
        headline_full:
          "[&>span]:whitespace-nowrap [&>span]:decoration-hyam-primary-600 [&>span]:underline-offset-[10px] md:[&>span]:underline-offset-[15px]",

        //On mobile need to be around 70vh and on desktop full screen
        //Use Important to ovvide the hyam-layout-full-height
        container_full: cn(
          "flex items-center overflow-hidden",
          "pb-0 pt-0",
          "!h-auto !min-h-[70vh]  md:h-fit lg:!h-screen  landscape:min-h-fit ",
          "mt-4 sm:m-0",
        ),
        //Translating by the heigth of the Navbar so the text is centered
        //Adding padding top on landscape otherwise the navbar will cover the text
        content_full: cn(
          "-translate-y-[10px] px-0 md:px-8 xl:-translate-y-[80px]",
          "landscape:pt-20 lg:landscape:pt-0",
        ),
        subheadline_full: cn(
          "mx-8 max-w-2xl text-left ",
          "mt-8 sm:mt-14 md:mt-32",
        ),
        headline_full_colored:
          "[&>span]:whitespace-nowrap [&>span]:decoration-hyam-primary-600 [&>span]:underline-offset-[10px] md:[&>span]:underline-offset-[15px]",
        content_full_colored: cn(
          "-translate-y-[10px] px-0 md:px-8 xl:-translate-y-[80px]",
          "landscape:pt-20 lg:landscape:pt-0",
        ),
        subheadline_full_colored: cn(
          "max-w-2xl px-8 font-light lg:px-24",
          "mt-12 mb-6 sm:mt-14 md:mt-16 md:mb-6",
        ),
        container_full_colored: cn(
          "overflow-hidden bg-hyam-primary-600",
          "flex items-center",
          "hyam-layout-full-height",
          "!h-auto !min-h-[70vh]  md:h-fit lg:!h-screen  landscape:min-h-fit ",
          "pb-0 pt-0",
          "mt-4 sm:m-0",
        ),
      },
    },
    HyamPrismicSliceRichText: {
      styles: {
        container: "block",
        content_container: "hyam-cols w-full",
        heading1: cn(
          slice_rich_text_heading,
          "mx-auto",
          "mt-8 lg:mt-16",
          "mb-6 lg:mb-16",
        ),
        heading2: cn(
          slice_rich_text_heading,
          "mx-auto",
          "mb-6 lg:mb-16 ",
        ),
        heading3: cn(
          slice_rich_text_heading,
          "mx-auto mb-6 pt-8 lg:mb-16 lg:pt-20",
        ),
        heading4: cn(
          slice_rich_text_heading,
          "mb-6",
        ),
        heading5: cn(
          slice_rich_text_heading,
          "font-medium",
          "mb-4",
        ),
        heading6: cn(
          slice_rich_text_heading,
          "mb-4",
        ),
        paragraph: cn(
          slice_rich_text_children,
          "hyam-text-body mb-5 font-light text-hyam-black",
        ),
        oList: cn(
          slice_rich_text_children,
          "hyam-text-body font-light",
        ),
        list: cn(
          slice_rich_text_children,
          "hyam-text-body font-light",
        ),
      },
    },
  };
