import cn from "classnames";
import { ComponentsConfig } from "hyam-prismic/types/componentsConfig";

export const componentsConfig: ComponentsConfig =
  {
    HyamPrismicSliceTestimonials: {},
    HyamPrismicSliceHeroBackgroundMedia: {
      styles: {
        image:
          "h-auto w-full  object-contain md:object-cover md:h-full",
        // max-h-[40rem] because the text has a position abosolute and I need to prevent it
        //from having to much spacing
        container_fullscreen:
          "bg-hyam-black max-h-[40rem] md:max-h-full",
        headline: "hyam-text-h2",
        subheadline: "font-light",
        content_flex_center:
          "flex-start mb-16 xl:col-start-3 xl:col-span-8",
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
