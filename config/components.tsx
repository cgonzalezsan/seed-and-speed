import cn from "classnames";
import { ComponentsConfig } from "hyam-prismic/types/componentsConfig";

export const componentsConfig: ComponentsConfig = {
  HyamPrismicSliceTestimonials: {},
  HyamPrismicSliceHeroBackgroundMedia: {
    styles: {
      image: "object-contain",
      container_fullscreen: "bg-hyam-black",
    },
    imageProps: { fill: false },
  },
  HyamPrismicSliceLogoSlider: {
    styles: {
      logo_link_sliding: "bg-transparent",
    },
    logoSeparator: <div className="bg-hyam-primary-600">X</div>,
  },
  HyamPrismicButton: {},
};
