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
      stylesReplace: {},
      imageProps: { fill: false },
    },
    HyamPrismicSliceLogoSlider: {
      styles: {
        logo_link_sliding: "bg-transparent",
      },
      logoSeparator: (
        <div className="bg-hyam-primary-600">
          X
        </div>
      ),
    },
    HyamPrismicButton: {},
  };
