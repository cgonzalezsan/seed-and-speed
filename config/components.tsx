import cn from "classnames";
import { ComponentsConfig } from "hyam-prismic/types/componentsConfig";

export const componentsConfig: ComponentsConfig =
  {
    HyamPrismicSliceTestimonials: {},
    HyamPrismicSliceHeroBackgroundMedia: {
      styles: {
        image: "object-contain",
        container_fullscreen: "bg-hyam-black",
      },
      imageProps: { fill: false },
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
          "items-end",
          "bg-hyam-primary-600",
        ),
      },
      styles: {
        link: "text-hyam-black uppercase",
        buttons_container: "grow-0",
      },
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
  };
