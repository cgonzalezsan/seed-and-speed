import cn from "classnames";
import { ComponentsConfig } from "hyam-prismic/types/componentsConfig";

export const componentsConfig: ComponentsConfig =
  {
    HyamPrismicSliceTestimonials: {},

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
        // max-h-[40rem] because the text has a position abosolute and I need to prevent it
        //from having to much spacing
        container_fullscreen: cn(
          "!h-screen bg-hyam-black md:max-h-full",
          "md-less:!h-auto",
        ),

        image: cn(
          "h-auto w-full  object-contain md:h-full md:object-cover",
          "order-1",
        ),

        headline: "hyam-text-h2",
        subheadline: "font-light",
        content_flex_center: cn(
          "flex-start mb-16 xl:col-span-8 xl:col-start-3",
          "justify-start",
          "grow-0",
          "gap-0",
        ),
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
    HyamPrismicButton: {},
  };
